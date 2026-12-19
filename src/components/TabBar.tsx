// The floating ink tab bar: a dark capsule above the home indicator, the active tab grows into a blaze pill with
// its label. Replaces the native tab bar so Offgrid doesn't wear the system (or upstream) look.
//
// It sits in the layout under the screens (not over them), so every screen already ends above it: no screen needs
// to know the bar's height. Inside the tabs the bottom safe-area inset is 0 for the same reason (`TabsSafeArea`).
import { router } from 'expo-router';
import type { TabTriggerSlotProps } from 'expo-router/ui';
import type { LucideIcon } from 'lucide-react-native';
import { useEffect, useState, type ReactNode } from 'react';
import { Keyboard, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';
import { SafeAreaInsetsContext, useSafeAreaInsets } from 'react-native-safe-area-context';

import { triggerHaptic } from '@/components/ui';
import { layout, monoFamily, motion, radius, space, useTheme } from '@/theme';

export const TAB_BAR_HEIGHT = 60;

/** Screens in the tabs end above the bar, so they get no bottom inset. */
export function TabsSafeArea({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return <SafeAreaInsetsContext.Provider value={{ ...insets, bottom: 0 }}>{children}</SafeAreaInsetsContext.Provider>;
}

/** The strip under the screens that holds the capsule. `TabList asChild` hands it the triggers. */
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
  return (
    <View style={{ backgroundColor: colors.bg, paddingBottom: Math.max(insets.bottom - space.sm, space.md), paddingTop: space.sm, paddingHorizontal: space.gutter }}>
      <View {...rest} style={[styles.bar, layout.column, { backgroundColor: colors.ink, shadowColor: colors.shadow }, style]}>
        {children}
      </View>
    </View>
  );
}

type ButtonProps = TabTriggerSlotProps & { icon: LucideIcon; label: string; testID: string };

export function TabButton({ icon: Icon, label, isFocused, testID, onPress, href: _href, ref: _ref, ...rest }: ButtonProps) {
  const { colors } = useTheme();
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
      style={[styles.slot, isFocused && styles.slotFocused]}>
      <Animated.View
        layout={LinearTransition.springify().damping(motion.spring.damping).stiffness(motion.spring.stiffness)}
        style={[styles.item, isFocused && { backgroundColor: colors.accent }]}>
        <Icon size={20} strokeWidth={2.2} color={isFocused ? colors.onAccent : colors.faint} />
        {isFocused ? (
          <Animated.Text entering={FadeIn.duration(motion.state)} numberOfLines={1} style={[styles.label, { color: colors.onAccent }]}>
            {label}
          </Animated.Text>
        ) : null}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: TAB_BAR_HEIGHT,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    shadowOpacity: 0.18,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  slot: { flex: 1, height: '100%', alignItems: 'center', justifyContent: 'center' },
  slotFocused: { flex: 1.9 },
  item: {
    height: 46,
    minWidth: 46,
    borderRadius: radius.pill,
    paddingHorizontal: space.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xs + 2,
  },
  label: { fontFamily: monoFamily, fontSize: 11, fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase' },
});
