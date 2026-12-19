// Offgrid's mark: a tent with a lit door (the app icon's drawing; scripts/brand/make-icons.py draws the
// same shapes).
import Svg, { Path, Rect } from 'react-native-svg';

import { useTheme } from '@/theme';

export const TENT = {
  body: 'M256 112 L424 318 V362 H88 V318 Z',
  door: 'M256 222 L344 362 H168 Z',
  ground: { x: 160, y: 380, width: 192, height: 16 },
};

export function TentMark({ size = 96, body, door }: { size?: number; body?: string; door?: string }) {
  const { colors } = useTheme();
  return (
    <Svg width={size} height={size} viewBox="56 72 400 400" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Path d={TENT.body} fill={body ?? colors.ink} />
      <Path d={TENT.door} fill={door ?? colors.accent} />
      <Rect {...TENT.ground} rx={3} fill={body ?? colors.ink} />
    </Svg>
  );
}
