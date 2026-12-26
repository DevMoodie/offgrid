#!/usr/bin/env python3
"""Draws the App Store artwork, one set per design (docs/store/artwork/README.md):

  a-paper   calm, shows the app
  b-night   rugged, one night trail that runs on from screenshot to screenshot

Each set gets screenshots for iPhone (1206 x 2622), iPad (2064 x 2752) and Android phones (1080 x 1920), search.png (3840 x 2560) and header.png
(3840 x 1646). Reads the raw captures docs/store/screenshots/en/<iphone|ipad|android>/NN-name.png (gitignored). The icons come
from scripts/brand/make-icons.py. Needs Google Chrome and Pillow.

The other languages get set A, in docs/store/artwork/<lang>/ (gitignored: 20 images each), with the texts of
docs/store/locales/<lang>.json and the captures of docs/store/screenshots/<lang>/.
Usage: python3 scripts/store-artwork.py [--lang xx|all] [word in the output's path ...]
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'docs/store/artwork'
LOCALES = ROOT / 'docs/store/locales'
SHOTS = ROOT / 'docs/store/screenshots/en'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
# The app's two palettes (src/theme/tokens.ts): A is light, B is night.
INK, PAPER, ACCENT = '#14284B', '#F2F5F8', '#A3155F'
NIGHT, NIGHT_INK, NIGHT_ACCENT = '#10191E', '#EAF1F2', '#8ED8E8'
CREDIT = 'Map © OpenStreetMap contributors'
ISLAND = (461, 42, 284, 110)  # on a 1206 px wide capture

# Screen, headline on A, headline on B (read in a row, B's make one story).
SCREENS = [
    ('01-home', 'Ready before the network goes', 'When the internet is gone'),
    ('02-route', 'Find the nearest hospital', 'Your phone still knows the way'),
    ('03-guide', 'First aid, always to hand', 'And what to do next'),
    ('04-assistant', 'Answers without a signal', 'It still answers you'),
    ('05-library', 'Wikipedia in your pocket', 'It still has Wikipedia'),
    ('06-plan', 'Your family knows what to do', 'And your family has a plan'),
]
SEARCH, TAGLINE = 'Your kit for when the internet is gone', 'OFFLINE SURVIVAL KIT'
LANG = 'en'  # language() changes it, with the texts above
RTL = ('ar', 'ur')
# The system's fonts for the scripts Space Grotesk and Plex Mono don't have; Turkish, German… are in both.
FONTS = {'ar': 'Geeza Pro', 'ur': 'Noto Nastaliq Urdu', 'hi': 'Kohinoor Devanagari', 'ja': 'Hiragino Sans', 'ko': 'Apple SD Gothic Neo', 'zh': 'PingFang SC', 'ru': 'Helvetica Neue'}
LINE = {'ar': 1.25, 'ur': 1.9, 'hi': 1.25, 'ja': 1.2, 'ko': 1.18, 'zh': 1.2}
# CSS size; margin, headline size, where the headline and the screen start (A) or the screen ends (B), B's ground line and
# tent width, the screen's corners at the top (A) and at the bottom (B, wide enough to hide iPadOS's resize handle).
DEVICES = {
    'iphone': dict(w=603, h=1311, margin=40, head=76, top=64, start=330, end=850, ground=1200, tent=163, radius=56, foot=56),
    'ipad': dict(w=1032, h=1376, margin=96, head=84, top=86, start=300, end=1010, ground=1262, tent=206, radius=36, foot=60),
    # Google Play's phone screenshots: 9:16, from an emulated Pixel 8's 1080 x 2400 captures.
    'android': dict(w=540, h=960, margin=36, head=58, top=44, start=236, end=600, ground=870, tent=120, radius=40, foot=40),
}


def tent(cx, base, width, body, door, ground=None):
    """TentMark's shapes standing on `base`."""
    s = width / 336
    p = lambda pts: ' '.join(f'{cx + (x - 256) * s:.1f},{base + (y - 362) * s:.1f}' for x, y in pts)
    out = f'<polygon points="{p([(256, 112), (424, 318), (424, 362), (88, 362), (88, 318)])}" fill="{body}"/>'
    out += f'<polygon points="{p([(256, 222), (344, 362), (168, 362)])}" fill="{door}"/>'
    if ground:
        out += f'<polygon points="{p([(160, 380), (352, 380), (352, 396), (160, 396)])}" fill="{ground}"/>'
    return out


def svg(w, h, inner, left=0):
    return f'<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="position:absolute;left:{left}px;top:0">{inner}</svg>'


def ridges(w, h, ground, rise):
    """Two ridges and the ground, `rise` px tall, repeating every `w / n` so a long strip stays lively."""
    unit = rise * 4.2
    n = max(1, round(w / unit))
    u = w / n
    far = [(0, 0.45), (0.1, 0.8), (0.2, 0.44), (0.34, 1), (0.47, 0.4), (0.6, 0.76), (0.71, 0.4), (0.84, 0.94)]
    near = [(0, 0.14), (0.14, 0.4), (0.27, 0.08), (0.42, 0.28), (0.57, 0.06), (0.74, 0.44), (0.9, 0.12)]
    out = ''
    for pts, color in ((far, '#22323A'), (near, '#2F424A')):
        line = ' '.join(f'{(i + x) * u:.0f},{ground - y * rise:.0f}' for i in range(n) for x, y in pts)
        out += f'<polygon points="0,{h} {line} {w},{ground - pts[0][1] * rise:.0f} {w},{h}" fill="{color}"/>'
    return out + f'<rect x="0" y="{ground}" width="{w}" height="{h - ground}" fill="#1C292F"/>'


def topo(name, x, y, width, opacity=1):
    return f'<img src="{(OUT / "src" / f"topo-{name}.svg").as_uri()}" style="position:absolute;left:{x}px;top:{y}px;width:{width}px;opacity:{opacity}">'


def headline(text, size, color, style='', fit=''):
    """`fit`: "WxH", the box the text must stay in; it shrinks until it does (the script in render())."""
    return f'<h1 dir="auto" data-fit="{fit}" style="font-size:{size}px;color:{color};{style}">{text}</h1>'


def capture(device, name, width, style, radius):
    file = SHOTS / device / f'{name}.png'
    # The simulator leaves the Dynamic Island out of most captures.
    x, y, iw, ih = (n * width / 1206 for n in ISLAND)
    island = f'<div style="position:absolute;left:{x:.1f}px;top:{y:.1f}px;width:{iw:.1f}px;height:{ih:.1f}px;border-radius:99px;background:#000"></div>' if device == 'iphone' else ''
    return f'<div style="position:absolute;width:{width}px;border-radius:{radius}px;overflow:hidden;{style}"><img src="{file.as_uri()}" style="display:block;width:100%">{island}</div>'


SHADOW = 'box-shadow:0 18px 50px rgba(20,40,75,.24)'


def screenshot(design, device, i):
    d = DEVICES[device]
    w, h, m = d['w'], d['h'], d['margin']
    name, *heads = SCREENS[i]
    inner = w - 2 * m
    credit = lambda color, where: f'<div class="credit" dir="auto" style="color:{color};{where}">{CREDIT}</div>' if name == '02-route' else ''
    if design == 'a-paper':
        body = topo('paper', -i * w * 0.6 - 120, -60, w * 4.4)
        body += headline(heads[0], d['head'], INK, f'position:absolute;left:{m}px;top:{d["top"]}px;width:{inner}px', f'{inner}x{d["start"] - d["top"] - 18}')
        body += capture(device, name, inner, f'left:{m}px;top:{d["start"]}px;{SHADOW}', d['radius'])
        return PAPER, body + credit('#42536F', f'left:{m}px;top:28px')
    strip = w * len(SCREENS)
    g = d['ground']
    camp = w * 0.82  # right of the headline
    trail = f'M{camp:.0f} {g + 34}' + ''.join(f' S{w * (k + 0.6):.0f} {g + (70 if k % 2 else 24)} {w * (k + 1):.0f} {g + 48}' for k in range(1, len(SCREENS)))
    land = ridges(strip, h, g, h * 0.17) + tent(camp, g, d['tent'], NIGHT_INK, NIGHT_ACCENT)
    land += f'<path d="{trail}" fill="none" stroke="{NIGHT_ACCENT}" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 20"/>'
    shot = Image.open(SHOTS / device / f'{name}.png')
    top = d['end'] - inner * shot.height / shot.width
    body = svg(strip, h, land, -i * w)
    body += capture(device, name, inner, f'left:{m}px;top:{top:.0f}px;box-shadow:0 0 0 3px #4A6470', d['foot'])
    text = heads[1].replace('phone', 'iPad') if device == 'ipad' else heads[1]
    body += headline(text, d['head'], NIGHT_INK, f'position:absolute;left:{m}px;top:{d["end"] + 40}px;width:{inner}px')
    return NIGHT, body + credit('#A9BCC2', 'left:0;right:0;bottom:12px;text-align:center')


CENTER = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center'


def search(design):
    """1200 x 800; the middle 677 x 322 is always shown."""
    if design == 'a-paper':
        mark = f'<svg width="112" height="95" viewBox="0 0 112 95">{tent(56, 83, 112, INK, ACCENT, INK)}</svg>'
        return PAPER, (
            topo('paper', -200, -240, 1920)
            + capture('iphone', '01-home', 310, f'left:-70px;top:140px;{SHADOW}', 34)
            + capture('iphone', '03-guide', 310, f'left:960px;top:90px;{SHADOW}', 34)
            + f'<div style="{CENTER};gap:26px">{mark}{headline(SEARCH, 68, INK, "width:677px", "677x200")}</div>'
        )
    moon = f'<circle cx="905" cy="180" r="44" fill="{NIGHT_INK}"/>'
    land = moon + ridges(1200, 800, 590, 210) + tent(600, 590, 190, NIGHT_INK, NIGHT_ACCENT)
    return NIGHT, svg(1200, 800, land) + headline('When the internet is gone', 54, NIGHT_INK, 'position:absolute;left:0;right:0;top:262px;text-align:center')


def header(design):
    """1200 x 514; the middle 514 x 206 is always shown."""
    if design == 'a-paper':
        route = f'<path d="M-20 420C120 400 190 330 300 322S470 400 600 396 800 250 930 238 1100 160 1230 90" fill="none" stroke="{ACCENT}" stroke-width="7"/>'
        route += '<circle cx="930" cy="238" r="26" fill="#1D4ED8" fill-opacity=".22"/><circle cx="930" cy="238" r="12" fill="#1D4ED8" stroke="#fff" stroke-width="4"/>'
        word = f'<div class="word">offgrid<span style="color:{ACCENT}">.</span></div><div class="sub" dir="auto">{TAGLINE}</div>'
        return PAPER, topo('paper', -260, -420, 1920) + svg(1200, 515, route) + f'<div style="position:absolute;left:0;right:0;top:168px;text-align:center">{word}</div>'
    moon = f'<circle cx="836" cy="122" r="34" fill="{NIGHT_INK}"/>'
    return NIGHT, topo('night', -300, -180, 1920, 0.55) + svg(1200, 515, moon + ridges(1200, 515, 372, 135) + tent(600, 372, 236, NIGHT_INK, NIGHT_ACCENT))


def face(family, file, weight):
    return f'@font-face{{font-family:"{family}";font-weight:{weight};src:url("{(ROOT / "assets/fonts" / file).as_uri()}")}}'


def css():
    other = FONTS.get(LANG)
    if not other:
        return CSS
    f = f'"{other}"'
    return CSS + (
        f'h1{{font-family:SG,{f};line-height:{LINE.get(LANG, 1.08)};letter-spacing:{"-.02em" if LANG == "ru" else "0"};word-break:{"auto-phrase" if LANG == "ja" else "keep-all" if LANG in ("ko", "zh") else "normal"}}}'
        f'.credit{{font-family:SG,{f}}}.sub{{font-family:{f if LANG == "ru" else "PM," + f};letter-spacing:{".02em" if LANG == "ru" else ".04em" if LANG not in RTL + ("hi",) else "0"};font-size:{18 if LANG == "ru" else 24}px}}'
    )


# Breaks Chinese between words, then shrinks each text until it is inside its box.
FIT = """<script>if(document.documentElement.lang==='zh')for(const e of document.querySelectorAll('h1'))e.innerHTML=[...new Intl.Segmenter('zh',{granularity:'word'}).segment(e.textContent)].map(x=>x.segment).join('<wbr>');document.fonts.ready.then(()=>{for(const e of document.querySelectorAll('h1[data-fit*="x"]')){const [w,h]=e.dataset.fit.split('x').map(Number);let s=parseFloat(e.style.fontSize);while(s>20&&(e.offsetHeight>h||e.scrollWidth>w+1))e.style.fontSize=--s+'px'}})</script>"""

CSS = (
    face('SG', 'SpaceGrotesk-Bold.ttf', 700)
    + face('SG', 'SpaceGrotesk-Medium.ttf', 500)
    + face('PM', 'IBMPlexMono-Medium.ttf', 500)
    + 'body{margin:0}h1{margin:0;font:700 10px/1.04 SG;letter-spacing:-.035em;text-wrap:balance}'
    + '.credit{position:absolute;font:500 13px SG}'
    + f'.word{{font:700 120px/1 SG;letter-spacing:-.045em;color:{INK}}}.sub{{margin-top:16px;font:500 20px PM;letter-spacing:.14em;color:#42536F}}'
)


def render(file, bg, body, w, h, ratio, zoom=1.0):
    """w x h CSS pixels at `ratio`; the body is drawn `zoom` times bigger."""
    file.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / 'page.html'
        page.write_text(f'<!doctype html><html lang="{LANG}"><meta charset="utf-8"><style>{css()}</style><div style="position:relative;overflow:hidden;width:{w}px;height:{h}px;background:{bg}"><div style="position:absolute;inset:0;zoom:{zoom}">{body}</div></div>{FIT}')
        raw = Path(tmp) / 'raw.png'
        subprocess.run(
            [CHROME, '--headless=new', f'--user-data-dir={tmp}/chrome', '--hide-scrollbars', '--allow-file-access-from-files', '--virtual-time-budget=6000',
             f'--force-device-scale-factor={ratio}', f'--window-size={w},{h}', f'--screenshot={raw}', page.as_uri()],
            check=True, stderr=subprocess.DEVNULL, stdout=subprocess.DEVNULL,
        )
        im = Image.open(raw).convert('RGB')  # the stores refuse transparency
        assert im.size == (w * ratio, h * ratio), im.size
        im.save(file, optimize=True)
    print(file.relative_to(ROOT), *im.size)


def language(lang):
    global LANG, SHOTS, SCREENS, SEARCH, TAGLINE, CREDIT
    t = json.loads((LOCALES / f'{lang}.json').read_text())
    LANG, SHOTS = lang, ROOT / 'docs/store/screenshots' / lang
    SCREENS = [(name, text, '') for (name, *_), text in zip(SCREENS, t['headlines'], strict=True)]
    SEARCH, TAGLINE, CREDIT = t['searchHeadline'], t['tagline'], t['mapCredit']


def draw(design, folder, only):
    jobs = [(f'{folder}/search.png', lambda: search(design), 1920, 1280, 2, 1.6), (f'{folder}/header.png', lambda: header(design), 1920, 823, 2, 1.6)]
    for device, d in DEVICES.items():
        if not (SHOTS / device).is_dir():
            continue
        for i, (name, *_) in enumerate(SCREENS):
            jobs.append((f'{folder}/{device}/{name}.png', lambda b=device, c=i: screenshot(design, b, c), d['w'], d['h'], 2, 1))
    for path, make, w, h, ratio, zoom in jobs:
        if not only or any(word in path for word in only):
            render(OUT / path, *make(), w, h, ratio, zoom)


args = sys.argv[1:]
if args[:1] == ['--lang']:
    for lang in sorted(f.stem for f in LOCALES.glob('*.json')) if args[1] == 'all' else [args[1]]:
        language(lang)
        draw('a-paper', lang, args[2:])
else:
    for design in ('a-paper', 'b-night'):
        draw(design, design, args)
