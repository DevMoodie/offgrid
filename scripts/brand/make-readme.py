# README art for Offgrid in DeenOD Studio's web style (deenod.com): dark ground, cream Space Grotesk
# headlines, tracked mono eyebrows, framed cards with a hard offset shadow. Offgrid's own card keeps the
# app's Trail palette (paper, ink green, blaze). Writes docs/readme/{hero,screens}[-es].png and the
# custom store buttons. Screenshots come from docs/readme/src (Release build on the simulator).
# Run: python3 scripts/brand/make-readme.py
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
FONTS = ROOT / 'assets/fonts'
SRC = ROOT / 'docs/readme/src'
OUT = ROOT / 'docs/readme'

NIGHT = (12, 10, 9)
CREAM = (243, 234, 216)
CREAM_DIM = (243, 234, 216, 150)
LIME = (200, 255, 58)
PAPER = (238, 239, 232)
INK = (29, 43, 34)
BLAZE = (194, 65, 12)
RULE = (38, 34, 30)


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


def tracked(d, xy, text, f, fill, tracking):
    """Text with letter spacing (Pillow has none): the mono eyebrows."""
    x, y = xy
    for ch in text:
        d.text((x, y), ch, font=f, fill=fill)
        x += d.textlength(ch, font=f) + tracking
    return x


def tracked_width(d, text, f, tracking):
    return sum(d.textlength(ch, font=f) + tracking for ch in text) - tracking


def phone(shot, width):
    """A screenshot in a plain ink bezel with rounded corners."""
    im = Image.open(SRC / shot).convert('RGB')
    h = round(im.height * width / im.width)
    im = im.resize((width, h), Image.LANCZOS)
    bez = round(width * 0.035)
    r = round(width * 0.13)
    out = Image.new('RGBA', (width + 2 * bez, h + 2 * bez), (0, 0, 0, 0))
    d = ImageDraw.Draw(out)
    d.rounded_rectangle((0, 0, out.width - 1, out.height - 1), r + bez, fill=(20, 20, 18))
    mask = Image.new('L', im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, width - 1, h - 1), r, fill=255)
    out.paste(im, (bez, bez), mask)
    return out


def tent(d, cx, top, w):
    """The app's tent mark (components/TentMark.tsx), scaled: body, blaze door, ground line."""
    s = w / 336
    def p(x, y):
        return (cx + (x - 256) * s, top + (y - 112) * s)
    d.polygon([p(256, 112), p(424, 318), p(424, 362), p(88, 362), p(88, 318)], fill=INK)
    d.polygon([p(256, 222), p(344, 362), p(168, 362)], fill=BLAZE)
    d.rectangle((*p(160, 380), *p(352, 396)), fill=INK)


def studio_lockup(d, x, y):
    f = font('IBMPlexMono-Medium.ttf', 22)
    x = tracked(d, (x, y), 'DEENOD', f, CREAM, 5) + 12
    w = tracked_width(d, 'STUDIO', f, 5)
    d.rectangle((x - 6, y - 3, x + w + 6, y + 29), fill=LIME)
    tracked(d, (x, y), 'STUDIO', f, NIGHT, 5)


def hero(lang):
    t = {
        'en': dict(eyebrow='OFFLINE SURVIVAL KIT', head=['Works when', 'nothing else', 'does.'],
                   body=['Maps with turn-by-turn navigation, emergency', 'services nearby, survival guides, Wikipedia and an',
                         'AI that lives on your phone. No signal needed.'],
                   specs='iOS 16.4+ · ANDROID 8+ · GPL-3.0 · 100% OFFLINE · NO TRACKING',
                   card='COMING SOON', tag=['The offline survival', 'kit for your phone.']),
        'es': dict(eyebrow='KIT DE SUPERVIVENCIA SIN CONEXIÓN', head=['Funciona cuando', 'nada más', 'funciona.'],
                   body=['Mapas con navegación giro a giro, servicios de', 'emergencia cercanos, guías, Wikipedia y una IA',
                         'que vive en tu móvil. Sin cobertura.'],
                   specs='iOS 16.4+ · ANDROID 8+ · GPL-3.0 · SIN CONEXIÓN · SIN RASTREO',
                   card='PRÓXIMAMENTE', tag=['El kit de supervivencia', 'sin conexión.']),
    }[lang]
    W, H = 2000, 1000
    im = Image.new('RGB', (W, H), NIGHT)
    d = ImageDraw.Draw(im, 'RGBA')
    studio_lockup(d, 110, 90)
    tracked(d, (110, 230), t['eyebrow'], font('IBMPlexMono-Regular.ttf', 24), CREAM_DIM, 6)
    fh = font('SpaceGrotesk-Bold.ttf', 112)
    y = 278
    for line in t['head']:
        d.text((104, y), line, font=fh, fill=CREAM)
        y += 118
    fb = font('SpaceGrotesk-Regular.ttf', 32)
    y += 34
    for line in t['body']:
        d.text((110, y), line, font=fb, fill=(243, 234, 216, 190))
        y += 46
    d.line((110, 880, 1060, 880), fill=RULE, width=2)
    tracked(d, (110, 906), t['specs'], font('IBMPlexMono-Regular.ttf', 19), CREAM_DIM, 2)

    # Offgrid's card: paper, a double rule and a blaze offset, like the product cards on deenod.com.
    cx0, cy0, cx1, cy1 = 1180, 110, 1880, 930
    d.rectangle((cx0 + 12, cy0 + 12, cx1 + 12, cy1 + 12), fill=BLAZE)
    d.rectangle((cx0, cy0, cx1, cy1), fill=PAPER)
    d.rectangle((cx0 + 10, cy0 + 10, cx1 - 10, cy1 - 10), outline=INK, width=3)
    d.rectangle((cx0 + 18, cy0 + 18, cx1 - 18, cy1 - 18), outline=INK, width=1)
    tracked(d, (cx0 + 60, cy0 + 64), t['card'], font('IBMPlexMono-Medium.ttf', 20), BLAZE, 5)
    tent(d, cx0 + 120, cy0 + 112, 120)
    d.text((cx0 + 200, cy0 + 108), 'Offgrid', font=font('SpaceGrotesk-Bold.ttf', 76), fill=INK)
    ft = font('SpaceGrotesk-Medium.ttf', 28)
    for i, line in enumerate(t['tag']):
        d.text((cx0 + 60, cy0 + 222 + i * 38), line, font=ft, fill=INK)
    ph = phone('home.png', 380)
    px = (cx0 + cx1) // 2 - ph.width // 2
    py = cy0 + 330
    clip = ph.crop((0, 0, ph.width, cy1 - 26 - py))
    im.paste(clip, (px, py), clip)
    return im


def screens(lang):
    labels = {
        'en': ['SET UP', 'HOME', 'MAPS', 'LIBRARY', 'ASSISTANT'],
        'es': ['PREPARA', 'INICIO', 'MAPAS', 'BIBLIOTECA', 'ASISTENTE'],
    }[lang]
    shots = ['welcome.png', 'home.png', 'map.png', 'library.png', 'assistant.png']
    pw, gap, mx = 330, 48, 70
    phones = [phone(s, pw) for s in shots]
    W = mx * 2 + len(phones) * phones[0].width + (len(phones) - 1) * gap
    H = 150 + phones[0].height + 70
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im, 'RGBA')
    d.rounded_rectangle((0, 0, W - 1, H - 1), 36, fill=NIGHT)
    f = font('IBMPlexMono-Regular.ttf', 22)
    x = mx
    for i, (p, label) in enumerate(zip(phones, labels)):
        tracked(d, (x + 6, 70), f'0{i + 1}', f, LIME, 4)
        tracked(d, (x + 52, 70), label, f, CREAM, 5)
        im.paste(p, (x, 150), p)
        x += p.width + gap
    return im


def button(top, name, w=520, h=128):
    """A store button in deenod.com's retro style: paper, ink border and inner ring, hard 6px offset shadow.
    No store logos: these are our own buttons, not Apple's or Google's badges."""
    pad = 10
    im = Image.new('RGBA', (w + pad, h + pad), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rectangle((pad, pad, w + pad - 1, h + pad - 1), fill=(21, 21, 21))
    d.rectangle((0, 0, w - 1, h - 1), fill=PAPER, outline=(21, 21, 21), width=4)
    d.rectangle((10, 10, w - 11, h - 11), outline=(21, 21, 21), width=2)
    ft = font('IBMPlexMono-Medium.ttf', 20)
    fn = font('SpaceGrotesk-Bold.ttf', 46)
    tw = tracked_width(d, top, ft, 4)
    tracked(d, ((w - tw) / 2, 26), top, ft, BLAZE, 4)
    nw = d.textlength(name, font=fn)
    d.text(((w - nw) / 2, 52), name, font=fn, fill=(21, 21, 21))
    return im


OUT.mkdir(parents=True, exist_ok=True)
for lang, suffix in (('en', ''), ('es', '-es')):
    hero(lang).save(OUT / f'hero{suffix}.png', optimize=True)
    screens(lang).save(OUT / f'screens{suffix}.png', optimize=True)
    top = 'COMING SOON TO' if lang == 'en' else 'PRÓXIMAMENTE EN'
    button(top, 'App Store').save(OUT / f'button-app-store{suffix}.png', optimize=True)
    button(top, 'Google Play').save(OUT / f'button-google-play{suffix}.png', optimize=True)
print('ok')
