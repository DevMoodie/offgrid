// The split floating tab bar: a light capsule with the browsing tabs (icon + label, the active one in blaze) and,
// beside it, a round ink button for the assistant. Replaces the native tab bar so Offgrid doesn't wear the system
// (or upstream) look.
//
// It sits in the layout under the screens (not over them), so every screen already ends above it: no screen needs
// to know the bar's height. Inside the tabs the bottom safe-area inset is 0 for the same reason (`TabsSafeArea`).
import { router } from 'expo-router';
import type { TabTriggerSlotProps } from 'expo-router/ui';
import type { LucideIcon } from 'lucide-react-native';
import { Children, useEffect, useState, type ReactNode } from 'react';
import { Keyboard, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaInsetsContext, useSafeAreaInsets } from 'react-native-safe-area-context';

import { triggerHaptic } from '@/components/ui';
import { layout, monoFamily, radius, space, useTheme } from '@/theme';

export const TAB_BAR_HEIGHT = 60;

/** Screens in the tabs end above the bar, so they get no bottom inset. */
export function TabsSafeArea({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return <SafeAreaInsetsContext.Provider value={{ ...insets, bottom: 0 }}>{children}</SafeAreaInsetsContext.Provider>;
}

/** The strip under the screens. `TabList asChild` hands it the triggers as direct children (expo-router only finds
 *  them there): all but the last go in the capsule, the last one is the round button. */
export function TabBar({ children, style, ...rest }: React.ComponentProps<typeof View>) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  // On Android the window resizes for the keyboard and the bar would ride on top of it.
  const [keyboard, setKeyboard] = useState(false);
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const show = Keyboard.addListener('keyboardDidShow', () => setKeyboard(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboard(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  if (keyboard) return null;
  const items = Children.toArray(children);
  const round = items.pop();
  return (
    <View style={{ backgroundColor: colors.bg, paddingBottom: Math.max(insets.bottom - space.sm, space.md), paddingTop: space.sm, paddingHorizontal: space.gutter }}>
      <View {...rest} style={[styles.row, layout.column, style]}>
        <View style={[styles.bar, { backgroundColor: colors.surfaceAlt, borderColor: colors.border, shadowColor: colors.shadow }]}>{items}</View>
        {round}
      </View>
    </View>
  );
}

type ButtonProps = TabTriggerSlotProps & { icon: LucideIcon; label: string; testID: string; round?: boolean };

export function TabButton({ icon: Icon, label, isFocused, testID, round, onPress, href: _href, ref: _ref, ...rest }: ButtonProps) {
  const { colors } = useTheme();
  const tint = isFocused ? colors.accent : colors.textTertiary;
  return (
    <Pressable
      {...rest}
      testID={testID}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: !!isFocused }}
      onPress={(e) => {
        if (!isFocused) triggerHaptic('selection');
        // Re-tapping the active tab pops its stack to the root, as the native tab bar did.
        else if (router.canDismiss()) router.dismissAll();
        onPress?.(e);
      }}
      style={({ pressed }) =>
        round
          ? [styles.round, { backgroundColor: isFocused ? colors.accent : colors.ink, shadowColor: colors.shadow, opacity: pressed ? 0.85 : 1 }]
          : [styles.slot, { opacity: pressed ? 0.6 : 1 }]
      }>
      {round ? (
        <Icon size={24} strokeWidth={2.2} color={isFocused ? colors.onAccent : colors.onInk} />
      ) : (
        <>
          <Icon size={21} strokeWidth={isFocused ? 2.4 : 2} color={tint} />
          <Text numberOfLines={1} maxFontSizeMultiplier={1.2} style={[styles.label, { color: tint }]}>
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
}

const shadow = { shadowOpacity: 0.14, shadowRadius: 14, shadowOffset: { width: 0, height: 5 }, elevation: 6 };

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  bar: {
    flex: 1,
    height: TAB_BAR_HEIGHT,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space.xs,
    ...shadow,
  },
  slot: { flex: 1, height: '100%', alignItems: 'center', justifyContent: 'center', gap: 3 },
  round: { width: TAB_BAR_HEIGHT, height: TAB_BAR_HEIGHT, borderRadius: TAB_BAR_HEIGHT / 2, alignItems: 'center', justifyContent: 'center', ...shadow },
  label: { fontFamily: monoFamily, fontSize: 10, fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase' },
});
