"""Draws the Offgrid icon and splash: an ink-green tent with a blaze door on a short ground line, on paper (the same
shapes as src/components/TentMark.tsx). Writes:

  assets/expo.icon/Assets/{tent,door}.svg + icon.json   iOS 26 Icon Composer layers and fill
  assets/images/icon.png                      1024 px, opaque (App Store, fallbacks)
  assets/images/android-icon-{foreground,background,monochrome}.png   adaptive icon layers
  assets/images/notification-icon.png         96 px white silhouette, door cut out
  assets/images/splash-icon.png               the tent on transparent (the splash is paper)

Colours: ink, paper and accent of src/theme/tokens.ts. Rerun after changing them or the tent. Needs Pillow only.
Usage: python3 scripts/brand/make-icons.py
"""
import json
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
IMG = ROOT / 'assets/images'
ICON = ROOT / 'assets/expo.icon'
INK, PAPER, BLAZE = '#1D2B22', '#EEEFE8', '#C2410C'

# TentMark's shapes, in its 512 box.
BODY = [(256, 112), (424, 318), (424, 362), (88, 362), (88, 318)]
DOOR = [(256, 222), (344, 362), (168, 362)]
GROUND = (160, 380, 352, 396)
CENTER = (256, 254)
# The tent spans this much of the 1024 icon's width.
SCALE = 0.62 * 1024 / (424 - 88)


def to_icon(pts, box=1.0):
    """512-box points to a 1024 canvas, centred; box < 1 shrinks the artwork (Android safe zone)."""
    s = SCALE * box
    return [(512 + (x - CENTER[0]) * s, 512 + (y - CENTER[1]) * s) for x, y in pts]


def ground(box=1.0):
    x0, y0, x1, y1 = GROUND
    return to_icon([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], box)


def draw(size, bg, body, door, box=1.0, cut_door=False):
    """Renders at 4x and downsamples. cut_door leaves the door transparent (silhouettes)."""
    S = size * 4
    k = S / 1024
    sc = lambda pts: [(x * k, y * k) for x, y in pts]
    im = Image.new('RGBA', (S, S), bg)
    d = ImageDraw.Draw(im)
    d.polygon(sc(to_icon(BODY, box)), fill=body)
    d.polygon(sc(ground(box)), fill=body)
    d.polygon(sc(to_icon(DOOR, box)), fill=(0, 0, 0, 0) if cut_door else door)
    return im.resize((size, size), Image.LANCZOS)


# iOS / generic icon
draw(1024, PAPER, INK, BLAZE).convert('RGB').save(IMG / 'icon.png')
# Android adaptive: solid paper background, artwork inside the 66% safe zone.
Image.new('RGB', (512, 512), PAPER).save(IMG / 'android-icon-background.png')
draw(512, (0, 0, 0, 0), INK, BLAZE, box=0.62).save(IMG / 'android-icon-foreground.png')
draw(432, (0, 0, 0, 0), 'white', None, box=0.62, cut_door=True).save(IMG / 'android-icon-monochrome.png')
# Splash on paper.
draw(456, (0, 0, 0, 0), INK, BLAZE, box=0.9).save(IMG / 'splash-icon.png')
# Android status-bar notification icon: white silhouette, a little larger so it reads at 24 dp.
draw(96, (0, 0, 0, 0), 'white', None, box=1.25, cut_door=True).save(IMG / 'notification-icon.png')

# iOS 26 Icon Composer layers (assets/expo.icon).
assets = ICON / 'Assets'
for old in assets.glob('*.svg'):
    old.unlink()
path = lambda pts: 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + ' Z'
svg = lambda body: f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">{body}</svg>\n'
(assets / 'tent.svg').write_text(svg(f'<path d="{path(to_icon(BODY))} {path(ground())}" fill="{INK}"/>'))
(assets / 'door.svg').write_text(svg(f'<path d="{path(to_icon(DOOR))}" fill="{BLAZE}"/>'))
icon = {
    'fill': {'automatic-gradient': 'extended-srgb:0.93333,0.93725,0.90980,1.00000'},
    'groups': [
        {'layers': [{'image-name': 'door.svg', 'name': 'door'}], 'shadow': {'kind': 'neutral', 'opacity': 0.4}, 'translucency': {'enabled': True, 'value': 0.3}},
        {'layers': [{'image-name': 'tent.svg', 'name': 'tent'}], 'shadow': {'kind': 'neutral', 'opacity': 0.3}},
    ],
    'supported-platforms': {'circles': ['watchOS'], 'squares': 'shared'},
}
(ICON / 'icon.json').write_text(json.dumps(icon, indent=2) + '\n')
print('ok')
