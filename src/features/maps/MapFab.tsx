import type { LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { PressableScale } from '@/components/ui';
import { radius, useTheme } from '@/theme';

const SIZE = 46;

/** Floating rounded map control: surface fill and the soft floating shadow. */
export function MapFab({
  icon: Icon,
  onPress,
  accessibilityLabel,
  active,
  selected,
  children,
  style,
  testID,
}: {
  icon?: LucideIcon;
  onPress: () => void;
  accessibilityLabel: string;
  active?: boolean;
  /** A toggle: announced as selected. */
  selected?: boolean;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  const { colors } = useTheme();
  return (
    <PressableScale
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={selected === undefined ? undefined : { selected }}
      onPress={onPress}
      haptic="selection"
      pressedScale={0.92}
      style={[styles.fab, { backgroundColor: colors.surfaceAlt, shadowColor: colors.shadow }, style]}>
      {children ?? (Icon ? <Icon size={21} color={active ? colors.accent : colors.text} strokeWidth={2} /> : null)}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  fab: {
    width: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
});
