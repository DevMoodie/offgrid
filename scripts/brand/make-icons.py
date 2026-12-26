"""Draws the Offgrid icons and splash: a tent with a door (the shapes of src/components/TentMark.tsx). Two icons,
both in the iOS binary so the App Store can test one against the other (docs/store/artwork/README.md):

  paper   navy tent on a short ground line, on Chart's pale ground: the app's icon
  night   white tent under a moon, ridges behind, on Night's ground: the alternate

Writes:
  assets/expo.icon, assets/night.icon         iOS 26 Icon Composer layers and fill (paper, night)
  assets/images/icon.png                      paper, 1024 px, opaque (App Store, fallbacks)
  docs/store/artwork/{a-paper,b-night}/icon-1024.png   both, for the stores
  assets/images/android-icon-{foreground,background,monochrome}.png   paper, adaptive icon layers
  assets/images/notification-icon.png         96 px white silhouette, door cut out
  assets/images/splash-icon{,-dark}.png       the tent on transparent, in each theme's colours

Colours: `ink`, `bg` and `accent` of each palette in src/theme/tokens.ts. Rerun after changing them or the shapes. Needs Pillow only.
Usage: python3 scripts/brand/make-icons.py
"""
import json
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
IMG = ROOT / 'assets/images'
ART = ROOT / 'docs/store/artwork'
# Chart (light): ink, ground, accent. Night (dark): ground, ink, accent, and two steps for the landscape.
INK, PAPER, ACCENT = '#14284B', '#F2F5F8', '#A3155F'
NIGHT, NIGHT_INK, NIGHT_ACCENT, RIDGE, NIGHT_GROUND = '#10191E', '#EAF1F2', '#8ED8E8', '#2F424A', '#1C292F'
CLEAR = (0, 0, 0, 0)

# TentMark's shapes, in its 512 box.
BODY = [(256, 112), (424, 318), (424, 362), (88, 362), (88, 318)]
DOOR = [(256, 222), (344, 362), (168, 362)]
GROUND = [(160, 380), (352, 380), (352, 396), (160, 396)]


def tent(pts, width, base):
    """512-box points on the 1024 canvas: the tent `width` wide, centred, standing on `base`."""
    s = width / (424 - 88)
    return [(512 + (x - 256) * s, base + (y - 362) * s) for x, y in pts]


def paper(width, base, body=INK, door=ACCENT):
    return [('ground', tent(GROUND, width, base), body), ('tent', tent(BODY, width, base), body), ('door', tent(DOOR, width, base), door)]


# Layers back to front: (name, polygon or (cx, cy, r), colour).
ICONS = {
    'paper': (PAPER, paper(711, 738)),
    'night': (
        NIGHT,
        [
            ('moon', (752, 262, 62), NIGHT_INK),
            ('ridge', [(0, 1024), (0, 690), (150, 596), (300, 676), (512, 520), (742, 690), (880, 604), (1024, 696), (1024, 1024)], RIDGE),
            ('ground', [(0, 846), (1024, 846), (1024, 1024), (0, 1024)], NIGHT_GROUND),
            ('tent', tent(BODY, 622, 846), NIGHT_INK),
            ('door', tent(DOOR, 622, 846), NIGHT_ACCENT),
        ],
    ),
}
MARK = paper(635, 716)  # Android layers and notification


def draw(size, bg, layers, box=1.0, silhouette=False):
    """Renders at 4x and downsamples. box scales the artwork around the middle (Android's safe zone); a silhouette is
    white with the door cut out."""
    S = size * 4
    im = Image.new('RGBA', (S, S), bg)
    d = ImageDraw.Draw(im)
    at = lambda x, y: ((512 + (x - 512) * box) * S / 1024, (512 + (y - 512) * box) * S / 1024)
    for name, shape, color in layers:
        fill = color if not silhouette else CLEAR if name == 'door' else 'white'
        if isinstance(shape, tuple):
            cx, cy, r = shape
            d.ellipse([at(cx - r, cy - r), at(cx + r, cy + r)], fill=fill)
        else:
            d.polygon([at(x, y) for x, y in shape], fill=fill)
    return im.resize((size, size), Image.LANCZOS)


# iOS / generic icon, and both for the stores
for name, folder in (('paper', 'a-paper'), ('night', 'b-night')):
    (ART / folder).mkdir(parents=True, exist_ok=True)
    draw(1024, *ICONS[name]).convert('RGB').save(ART / folder / 'icon-1024.png')
draw(1024, *ICONS['paper']).convert('RGB').save(IMG / 'icon.png')
# Android adaptive: solid paper background, artwork inside the 66% safe zone.
Image.new('RGB', (512, 512), PAPER).save(IMG / 'android-icon-background.png')
draw(512, CLEAR, MARK, box=0.62).save(IMG / 'android-icon-foreground.png')
draw(432, CLEAR, MARK, box=0.62, silhouette=True).save(IMG / 'android-icon-monochrome.png')
# Splash: `ink` and `accent` of each palette.
draw(456, CLEAR, paper(635, 716), box=0.9).save(IMG / 'splash-icon.png')
draw(456, CLEAR, paper(635, 716, NIGHT_INK, NIGHT_ACCENT), box=0.9).save(IMG / 'splash-icon-dark.png')
# Android status-bar notification icon: white silhouette, a little larger so it reads at 24 dp.
draw(96, CLEAR, MARK, box=1.25, silhouette=True).save(IMG / 'notification-icon.png')


# iOS 26 Icon Composer. expo.icon is the app's icon; plugins/with-alternate-icon.js adds the other.
def composer(folder, bg, layers):
    assets = folder / 'Assets'
    assets.mkdir(parents=True, exist_ok=True)
    for old in assets.glob('*.svg'):
        old.unlink()
    for name, shape, color in layers:
        if isinstance(shape, tuple):
            body = f'<circle cx="{shape[0]}" cy="{shape[1]}" r="{shape[2]}" fill="{color}"/>'
        else:
            body = f'<path d="M{" L".join(f"{x:.1f} {y:.1f}" for x, y in shape)} Z" fill="{color}"/>'
        (assets / f'{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">{body}</svg>\n')
    names = [n for n, _, _ in layers]
    layer = lambda name: {'image-name': f'{name}.svg', 'name': name}
    front = [n for n in ('tent', 'ground') if n in names] if 'ridge' not in names else ['tent']
    back = [n for n in reversed(names) if n not in front and n != 'door']
    rgb = ','.join(f'{int(bg[i:i + 2], 16) / 255:.5f}' for i in (1, 3, 5))
    groups = [  # front to back
        {'layers': [layer('door')], 'shadow': {'kind': 'neutral', 'opacity': 0.4}, 'translucency': {'enabled': True, 'value': 0.3}},
        {'layers': [layer(n) for n in front], 'shadow': {'kind': 'neutral', 'opacity': 0.3}},
    ]
    if back:
        groups.append({'layers': [layer(n) for n in back]})
    icon = {
        'fill': {'automatic-gradient': f'extended-srgb:{rgb},1.00000'},
        'groups': groups,
        'supported-platforms': {'circles': ['watchOS'], 'squares': 'shared'},
    }
    (folder / 'icon.json').write_text(json.dumps(icon, indent=2) + '\n')


composer(ROOT / 'assets/expo.icon', *ICONS['paper'])
composer(ROOT / 'assets/night.icon', *ICONS['night'])
print('ok')
