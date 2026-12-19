"""Draws the Offgrid icon and splash (the "Trail" look): three topographic contour rings in paper around a blaze
summit dot, on ink green. Writes:

  assets/expo.icon/Assets/{contours,summit}.svg + icon.json   iOS 26 Icon Composer layers and fill
  assets/images/icon.png                      1024 px, opaque (App Store, fallbacks)
  assets/images/android-icon-{foreground,background,monochrome}.png   adaptive icon layers
  assets/images/notification-icon.png         96 px white silhouette
  assets/images/splash-icon.png               ink rings and blaze dot on transparent (the splash is paper)

Colours: ink, paper and accent of src/theme/tokens.ts. Rerun after changing them. Needs Pillow only.
Usage: python3 scripts/brand/make-icons.py
"""
import json
import math
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
IMG = ROOT / 'assets/images'
ICON = ROOT / 'assets/expo.icon'
INK, PAPER, BLAZE = '#1D2B22', '#EEEFE8', '#C2410C'

# Three nested contour loops in a 1024 box, summit slightly up-right of centre.
CX, CY = 540, 492
RINGS = [(330, 0.07, 0.05, 0.3), (232, 0.09, 0.06, 0.9), (138, 0.11, 0.07, 1.6)]
DOT = (CX + 14, CY - 8, 50)


def ring_points(r, a, b, phi, n=360, scale=1.0, ox=0.0, oy=0.0):
    pts = []
    for i in range(n):
        t = 2 * math.pi * i / n
        rr = r * (1 + a * math.sin(2 * t + phi) + b * math.cos(3 * t - phi))
        x = CX + rr * math.cos(t)
        y = CY + rr * math.sin(t) * 0.92
        pts.append((ox + x * scale, oy + y * scale))
    return pts


def svg_path(pts):
    return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + ' Z'


def draw(size, bg, ring_color, dot_color, stroke=22, scale_box=1.0):
    """Renders at 4x and downsamples. scale_box shrinks the 1024 artwork into the centre (Android safe zone)."""
    S = size * 4
    k = S / 1024 * scale_box
    off = (S - 1024 * k) / 2
    # Each ring is a filled band (outer loop on, inner loop off) on a mask: no stroke-join artefacts.
    mask = Image.new('L', (S, S), 0)
    m = ImageDraw.Draw(mask)
    for r, a, b, phi in RINGS:
        m.polygon(ring_points(r + stroke / 2, a, b, phi, scale=k, ox=off, oy=off), fill=255)
        m.polygon(ring_points(r - stroke / 2, a, b, phi, scale=k, ox=off, oy=off), fill=0)
    im = Image.new('RGBA', (S, S), bg)
    im.paste(Image.new('RGBA', (S, S), ring_color), (0, 0), mask)
    d = ImageDraw.Draw(im)
    x, y, rad = DOT
    x, y, rad = off + x * k, off + y * k, rad * k
    d.ellipse([x - rad, y - rad, x + rad, y + rad], fill=dot_color)
    return im.resize((size, size), Image.LANCZOS)


# iOS / generic icon
draw(1024, INK, PAPER, BLAZE).convert('RGB').save(IMG / 'icon.png')
# Android adaptive: solid ink background, artwork inside the 66% safe zone.
Image.new('RGB', (512, 512), INK).save(IMG / 'android-icon-background.png')
draw(512, (0, 0, 0, 0), PAPER, BLAZE, scale_box=0.62).save(IMG / 'android-icon-foreground.png')
draw(432, (0, 0, 0, 0), 'white', 'white', scale_box=0.62).save(IMG / 'android-icon-monochrome.png')
# Splash on paper: ink rings, blaze dot.
draw(456, (0, 0, 0, 0), INK, BLAZE, stroke=26).save(IMG / 'splash-icon.png')
# Android status-bar notification icon: white silhouette, thicker so it survives 24 dp.
draw(96, (0, 0, 0, 0), 'white', 'white', stroke=60, scale_box=1.1).save(IMG / 'notification-icon.png')

# iOS 26 Icon Composer layers (assets/expo.icon).
assets = ICON / 'Assets'
for old in assets.glob('*.svg'):
    old.unlink()
rings = ''.join(f'<path d="{svg_path(ring_points(r, a, b, phi))}" fill="none" stroke="{PAPER}" stroke-width="22" stroke-linejoin="round"/>' for r, a, b, phi in RINGS)
(assets / 'contours.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">{rings}</svg>\n')
x, y, rad = DOT
(assets / 'summit.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><circle cx="{x}" cy="{y}" r="{rad}" fill="{BLAZE}"/></svg>\n')
icon = {
    'fill': {'automatic-gradient': 'extended-srgb:0.11373,0.16863,0.13333,1.00000'},
    'groups': [
        {'layers': [{'image-name': 'summit.svg', 'name': 'summit'}], 'shadow': {'kind': 'neutral', 'opacity': 0.5}, 'translucency': {'enabled': True, 'value': 0.3}},
        {'layers': [{'image-name': 'contours.svg', 'name': 'contours'}], 'shadow': {'kind': 'none', 'opacity': 0}},
    ],
    'supported-platforms': {'circles': ['watchOS'], 'squares': 'shared'},
}
(ICON / 'icon.json').write_text(json.dumps(icon, indent=2) + '\n')
print('ok')
