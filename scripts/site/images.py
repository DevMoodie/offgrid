#!/usr/bin/env python3
"""Build the landing page's and the README's images from the raw store captures.

Reads docs/store/screenshots/<lang>/iphone/NN-name.png (the same simulator captures
scripts/store-artwork.py frames for the stores), then docs/site-captures/<lang>/iphone/NN-name.png (captures
only the page and the README show, such as an official alert: kept out of the store folder so they don't become
store screenshots), and writes:
  site/img/screens/<lang>/<key>.webp   phone screens, 600 px wide (shown at ~300 pt, 2x)
  site/img/screens/<lang>/carplay-car.webp  the CarPlay screen (NN-carplay.car.png, 800 x 480 as captured)
  site/img/apple-touch-icon.png        180 px, site/img/icon-512.png (manifest, JSON-LD), site/favicon.png, site/icon.png
  docs/readme/<lang>/<key>.jpg         README screens, 480 px wide (shown at 240 px, 2x), 1 px panel border
  docs/readme/<lang>/carplay-car.jpg   README CarPlay screen, 800 px wide, same border
  docs/readme/hero-<lang>.jpg          README banner: five phones on the app's ground
A screen missing in one language falls back to the other one, so the page never shows a hole;
rerun after a new round of captures. Extra source folders (laid out like docs/store/screenshots)
can be passed with --extra DIR; they are searched after the store captures.
Run from the repo root: python3 scripts/site/images.py [--extra DIR ...]
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / 'docs/store/screenshots'
SITE_SRC = ROOT / 'docs/site-captures'
OUT = ROOT / 'site/img'
README = ROOT / 'docs/readme'
FONTS = ROOT / 'assets/fonts'
ICON = ROOT / 'assets/images/icon.png'
LANGS = ('es', 'en')

# Screen key -> words matched against the capture's file name (first match wins).
SCREENS = {
    'home': ('home',),
    'navigation': ('navigation', 'route'),
    'emergency': ('emergency',),
    'firstaid': ('firstaid', 'guide'),
    'assistant': ('assistant',),
    'library': ('library',),
    'plan': ('plan',),
    'kit': ('kit',),
    'carplay': ('carplay',),
    'alerts': ('alerts',),
}
# The car's screen of a CarPlay capture: NN-carplay.car.png next to the phone's NN-carplay.png.
CAR = ('carplay',)

# The README banner's phones, left to right.
HERO = ('kit', 'home', 'navigation', 'emergency', 'assistant')
# The app's light palette (src/theme/tokens.ts).
BG = (242, 245, 248)
BORDER = (197, 209, 221)
INK = (20, 40, 75)

def find_capture(lang: str, words, roots, car=False):
    order = [lang] + [l for l in LANGS if l != lang]
    for l in order:
        for root in roots:
            folder = root / l / 'iphone'
            if not folder.is_dir():
                continue
            for word in words:
                hits = sorted(p for p in folder.glob('*.png') if word in p.stem and p.stem.endswith('.car') == car)
                if hits:
                    return hits[0]
    return None


def font(name: str, size: int):
    return ImageFont.truetype(str(FONTS / name), size)



def rounded(img: Image.Image, radius: int) -> Image.Image:
    mask = Image.new('L', img.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *img.size), radius, fill=255)
    out = Image.new('RGBA', img.size)
    out.paste(img, (0, 0), mask)
    return out


def readme_screen(src: Path, dst: Path, width=480):
    # JPEG has no transparency and GitHub's page is white or near black, so the screen gets
    # square corners and a thin border, like the app's panels, instead of a rounded phone.
    img = Image.open(src).convert('RGB')
    img = img.resize((width, round(width * img.height / img.width)), Image.LANCZOS)
    ImageDraw.Draw(img).rectangle((0, 0, img.width - 1, img.height - 1), outline=BORDER, width=2)
    img.save(dst, quality=84, optimize=True, progressive=True)


def readme_hero(shots, dst: Path):
    pw, gap, margin, lift = 340, 44, 80, 64
    ph = round(pw * 2868 / 1320)
    W = len(shots) * (pw + 20) + (len(shots) - 1) * gap + 2 * margin
    H = ph + 20 + lift + 2 * margin
    canvas = Image.new('RGB', (W, H), BG)
    mid = len(shots) // 2
    for i, src in enumerate(shots):
        if not src:
            continue
        shot = Image.open(src).convert('RGB').resize((pw, ph), Image.LANCZOS)
        frame = rounded(Image.new('RGB', (pw + 20, ph + 20), INK), 56)
        frame.alpha_composite(rounded(shot, 46), (10, 10))
        # Phones step down from the middle one, which sits highest.
        y = margin + round(lift * abs(i - mid) / max(mid, 1))
        canvas.paste(frame, (margin + i * (pw + 20 + gap), y), frame)
    canvas.save(dst, quality=86, optimize=True, progressive=True)


def main(argv):
    roots = [SRC, SITE_SRC]
    args = list(argv)
    while '--extra' in args:
        i = args.index('--extra')
        roots.append(Path(args[i + 1]).expanduser().resolve())
        del args[i:i + 2]

    for lang in LANGS:
        folder = OUT / 'screens' / lang
        folder.mkdir(parents=True, exist_ok=True)
        for key, words in SCREENS.items():
            src = find_capture(lang, words, roots)
            if not src:
                print(f'  {lang}/{key}: no capture (the page hides that phone)')
                continue
            img = Image.open(src).convert('RGB')
            img = img.resize((600, round(600 * img.height / img.width)), Image.LANCZOS)
            img.save(folder / f'{key}.webp', quality=82, method=6)
            print(f'  {lang}/{key}: {src.relative_to(src.parents[2])}')
        car = find_capture(lang, CAR, roots, car=True)
        if car:
            Image.open(car).convert('RGB').resize((800, 480), Image.LANCZOS).save(folder / 'carplay-car.webp', quality=84, method=6)
            print(f'  {lang}/carplay-car: {car.relative_to(car.parents[2])}')
        else:
            print(f'  {lang}/carplay-car: no capture (the page shows the phone alone)')

        readme = README / lang
        readme.mkdir(parents=True, exist_ok=True)
        for key, words in SCREENS.items():
            src = find_capture(lang, words, roots)
            if src:
                readme_screen(src, readme / f'{key}.jpg')
        if car:
            readme_screen(car, readme / 'carplay-car.jpg', width=800)
        readme_hero([find_capture(lang, SCREENS[k], roots) for k in HERO], README / f'hero-{lang}.jpg')

    icon = Image.open(ICON).convert('RGB')
    icon.resize((180, 180), Image.LANCZOS).save(OUT / 'apple-touch-icon.png', optimize=True)
    icon.resize((512, 512), Image.LANCZOS).save(OUT / 'icon-512.png', optimize=True)
    # The browser tab's icon (site/favicon.svg is the same mark).
    for name, size in (('favicon', 48), ('icon', 128)):
        rounded(icon.resize((size * 4, size * 4), Image.LANCZOS), size * 7 // 8).resize((size, size), Image.LANCZOS).save(ROOT / f'site/{name}.png', optimize=True)
    print('done')


if __name__ == '__main__':
    main(sys.argv[1:])
