# README art in Offgrid's own Trail look (docs/STYLE_GUIDE.md): paper ground, ink green, one blaze accent,
# rounded tiles, Space Grotesk headlines and tracked IBM Plex Mono labels. Writes docs/readme/{hero,screens}
# [-es].png and our own store buttons (no Apple or Google badges). Screenshots come from docs/readme/src
# (Release build on the simulator). Run: python3 scripts/brand/make-readme.py
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
FONTS = ROOT / 'assets/fonts'
SRC = ROOT / 'docs/readme/src'
OUT = ROOT / 'docs/readme'

PAPER = (238, 239, 232)
SURFACE = (225, 228, 217)
INK = (29, 43, 34)
INK_2 = (63, 77, 67)
FAINT = (120, 130, 118)
ON_INK = (238, 239, 232)
BLAZE = (194, 65, 12)
BLAZE_SOFT = (244, 217, 194)


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


def tracked(d, xy, text, f, fill, tracking):
    """Text with letter spacing (Pillow has none): the mono labels."""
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
    d.rounded_rectangle((0, 0, out.width - 1, out.height - 1), r + bez, fill=(20, 24, 21))
    mask = Image.new('L', im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, width - 1, h - 1), r, fill=255)
    out.paste(im, (bez, bez), mask)
    return out


def tent(d, cx, top, w, body=INK):
    """The app's tent mark (components/TentMark.tsx), scaled: body, blaze door, ground line."""
    s = w / 336
    def p(x, y):
        return (cx + (x - 256) * s, top + (y - 112) * s)
    d.polygon([p(256, 112), p(424, 318), p(424, 362), p(88, 362), p(88, 318)], fill=body)
    d.polygon([p(256, 222), p(344, 362), p(168, 362)], fill=BLAZE)
    d.rectangle((*p(160, 380), *p(352, 396)), fill=body)


def wordmark(d, x, y, size, color=INK):
    """"offgrid." with the blaze dot, as on Home."""
    f = font('SpaceGrotesk-Bold.ttf', size)
    d.text((x, y), 'offgrid', font=f, fill=color)
    d.text((x + d.textlength('offgrid', font=f), y), '.', font=f, fill=BLAZE)


def hero(lang):
    t = {
        'en': dict(eyebrow='OFFLINE SURVIVAL KIT', head=['Works when', 'nothing else', 'does.'],
                   body=['Maps with turn-by-turn navigation, emergency', 'services nearby, survival guides, Wikipedia and an',
                         'AI that lives on your phone. No signal needed.'],
                   chips=['iOS 16.4+', 'ANDROID 8+', 'GPL-3.0', '100% OFFLINE', 'NO TRACKING'], soon='NOW ON GOOGLE PLAY'),
        'es': dict(eyebrow='KIT DE SUPERVIVENCIA SIN CONEXIÓN', head=['Funciona cuando', 'nada más', 'funciona.'],
                   body=['Mapas con navegación giro a giro, servicios de', 'emergencia cercanos, guías, Wikipedia y una IA',
                         'que vive en tu móvil. Sin cobertura.'],
                   chips=['iOS 16.4+', 'ANDROID 8+', 'GPL-3.0', 'SIN CONEXIÓN', 'SIN RASTREO'], soon='YA EN GOOGLE PLAY'),
    }[lang]
    W, H = 2000, 1000
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, W - 1, H - 1), 44, fill=PAPER)
    tent(d, 150, 92, 84)
    wordmark(d, 210, 84, 60)
    tracked(d, (110, 232), t['eyebrow'], font('IBMPlexMono-Medium.ttf', 24), BLAZE, 6)
    fh = font('SpaceGrotesk-Bold.ttf', 112)
    y = 276
    for line in t['head']:
        d.text((104, y), line, font=fh, fill=INK)
        y += 118
    fb = font('SpaceGrotesk-Regular.ttf', 32)
    y += 30
    for line in t['body']:
        d.text((110, y), line, font=fb, fill=INK_2)
        y += 46
    # Labels as rounded chips, like the app's Badge.
    fc = font('IBMPlexMono-Medium.ttf', 19)
    x = 110
    for chip in t['chips']:
        w = tracked_width(d, chip, fc, 2) + 36
        d.rounded_rectangle((x, 878, x + w, 926), 24, fill=SURFACE)
        tracked(d, (x + 18, 890), chip, fc, INK, 2)
        x += w + 12

    # The ink hero tile from onboarding, with Home inside.
    cx0, cy0, cx1, cy1 = 1200, 70, 1900, 930
    d.rounded_rectangle((cx0, cy0, cx1, cy1), 44, fill=INK)
    fs = font('IBMPlexMono-Medium.ttf', 20)
    sw = tracked_width(d, t['soon'], fs, 4) + 40
    d.rounded_rectangle((cx0 + 50, cy0 + 50, cx0 + 50 + sw, cy0 + 96), 23, fill=BLAZE)
    tracked(d, (cx0 + 70, cy0 + 61), t['soon'], fs, ON_INK, 4)
    ph = phone('home.png', 400)
    px = (cx0 + cx1) // 2 - ph.width // 2
    py = cy0 + 140
    clip = ph.crop((0, 0, ph.width, cy1 - py))
    # Round off the tile's bottom corners over the phone.
    mask = Image.new('L', (W, H), 0)
    ImageDraw.Draw(mask).rounded_rectangle((cx0, cy0, cx1, cy1), 44, fill=255)
    layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    layer.paste(clip, (px, py), clip)
    im.paste(layer, (0, 0), Image.composite(layer.getchannel('A'), Image.new('L', (W, H), 0), mask))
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
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, W - 1, H - 1), 44, fill=SURFACE)
    f = font('IBMPlexMono-Medium.ttf', 22)
    x = mx
    for i, (p, label) in enumerate(zip(phones, labels)):
        tracked(d, (x + 6, 70), f'0{i + 1}', f, BLAZE, 4)
        tracked(d, (x + 52, 70), label, f, INK, 5)
        im.paste(p, (x, 150), p)
        x += p.width + gap
    return im


def button(top, name, w=520, h=132):
    """Our store button: an ink tile like the app's ink cards, a blaze mono overline and the store's name.
    No store logos: these are our own buttons, not Apple's or Google's badges."""
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, w - 1, h - 1), 34, fill=INK)
    ft = font('IBMPlexMono-Medium.ttf', 20)
    fn = font('SpaceGrotesk-Bold.ttf', 46)
    tw = tracked_width(d, top, ft, 4)
    tracked(d, ((w - tw) / 2, 26), top, ft, BLAZE_SOFT, 4)
    nw = d.textlength(name, font=fn)
    d.text(((w - nw) / 2, 54), name, font=fn, fill=ON_INK)
    return im


OUT.mkdir(parents=True, exist_ok=True)
for lang, suffix in (('en', ''), ('es', '-es')):
    hero(lang).save(OUT / f'hero{suffix}.png', optimize=True)
    screens(lang).save(OUT / f'screens{suffix}.png', optimize=True)
    soon, live = ('COMING SOON TO', 'GET IT ON') if lang == 'en' else ('PRÓXIMAMENTE EN', 'DISPONIBLE EN')
    button(soon, 'App Store').save(OUT / f'button-app-store{suffix}.png', optimize=True)
    button(live, 'Google Play').save(OUT / f'button-google-play{suffix}.png', optimize=True)
print('ok')
