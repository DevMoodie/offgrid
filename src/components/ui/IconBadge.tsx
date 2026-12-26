import type { LucideIcon } from 'lucide-react-native';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { radius, useTheme, type Hue } from '@/theme';

type Props = {
  icon: LucideIcon;
  hue?: Hue;
  /** Raw color; overrides hue. */
  color?: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
};

/** Category icon on a small rounded paper tile (40×40 by default): the hue colours the stroke only. */
export function IconBadge({ icon: Icon, hue = 'neutral', color, size = 40, style }: Props) {
  const { colors, hue: hueOf } = useTheme();
  const fg = color ?? hueOf(hue).fg;
  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: radius.sm,
          backgroundColor: colors.bg,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}>
      <Icon size={Math.round(size * 0.48)} color={fg} strokeWidth={size >= 48 ? 1.6 : 1.9} />
    </View>
  );
}
