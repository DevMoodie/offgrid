// The split floating tab bar: a light capsule with the browsing tabs (icon + label, the active one in blaze) and,
// beside it, a round ink button for the assistant. Replaces the native tab bar so Offgrid doesn't wear the system
// (or upstream) look.
//
// It sits in the layout under the screens (not over them), so every screen already ends above it: no screen needs
// to know the bar's height. Inside the tabs the bottom safe-area inset is 0 for the same reason (`TabsSafeArea`).
// On a wide window (lib/window.tsx) the same pieces stand at the side instead, with Downloads and Settings at the foot.
import { router, type Href } from 'expo-router';
import type { TabTriggerSlotProps } from 'expo-router/ui';
import { BookOpen, Download, House, Map as MapIcon, MessageCircle, Settings, type LucideIcon } from 'lucide-react-native';
import { Children, useEffect, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaInsetsContext, useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton, triggerHaptic } from '@/components/ui';
import { useWindowLayout } from '@/lib/window';
import { RAIL_WIDTH } from '@/lib/window-core';
import { layout, monoFamily, radius, space, useTheme } from '@/theme';

export const TAB_BAR_HEIGHT = 60;
/** Width of the side bar's capsule and of its round button. */
const RAIL_BUTTON = 76;

/** Screens in the tabs end above the bar (or beside it), so they get no inset on its side. */
export function TabsSafeArea({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const { rail } = useWindowLayout();
  return <SafeAreaInsetsContext.Provider value={rail ? { ...insets, left: 0 } : { ...insets, bottom: 0 }}>{children}</SafeAreaInsetsContext.Provider>;
}

/** The strip under the screens. `TabList asChild` hands it the triggers as direct children (expo-router only finds
 *  them there): all but the last go in the capsule, the last one is the round button. */
export function TabBar({ children, style, ...rest }: React.ComponentProps<typeof View>) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { rail } = useWindowLayout();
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
  const items = Children.toArray(children);
  const round = items.pop();
  if (rail) {
    return (
      <RailFrame {...rest} round={round}>
        {items}
      </RailFrame>
    );
  }
  if (keyboard) return null;
  return (
    <View style={{ backgroundColor: colors.bg, paddingBottom: Math.max(insets.bottom - space.sm, space.md), paddingTop: space.sm, paddingLeft: space.gutter, paddingRight: space.gutter + insets.right }}>
      <View {...rest} style={[styles.row, layout.column, style]}>
        <View style={[styles.bar, { backgroundColor: colors.surfaceAlt, borderColor: colors.border, shadowColor: colors.shadow }]}>{items}</View>
        {round}
      </View>
    </View>
  );
}

/** The side bar: the capsule upright, the assistant's button under it, Downloads and Settings at the foot. */
function RailFrame({ children, round, ...rest }: React.ComponentProps<typeof View> & { round: ReactNode }) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View
      {...rest}
      style={[
        styles.rail,
        { width: RAIL_WIDTH + insets.left, paddingLeft: insets.left, paddingTop: insets.top + space.md, paddingBottom: Math.max(insets.bottom, space.lg), backgroundColor: colors.bg },
      ]}>
      <View style={[styles.capsule, { backgroundColor: colors.surfaceAlt, borderColor: colors.border, shadowColor: colors.shadow }]}>{children}</View>
      {round}
      <View style={{ flex: 1 }} />
      <IconButton testID="open-downloads" size={48} icon={Download} accessibilityLabel={t('downloads.title')} onPress={() => router.push('/downloads')} />
      <IconButton testID="open-settings" size={48} icon={Settings} accessibilityLabel={t('settings:title')} onPress={() => router.push('/settings')} />
    </View>
  );
}

/** The same side bar for a wide screen that lives outside the tabs (the guide): its buttons go back to them. */
export function SideRail({ active }: { active: 'library' }) {
  const { t } = useTranslation();
  const button = (name: string, icon: LucideIcon, label: string, href: Href, round = false) => (
    <TabButton key={name} testID={`rail-${name}`} icon={icon} label={label} round={round} isFocused={name === active} onPress={() => router.navigate(href)} />
  );
  return (
    <RailFrame round={button('assistant', MessageCircle, t('tabs.assistant'), '/assistant', true)}>
      {button('home', House, t('tabs.home'), '/')}
      {button('maps', MapIcon, t('tabs.maps'), '/maps')}
      {button('library', BookOpen, t('tabs.library'), '/library')}
    </RailFrame>
  );
}

type ButtonProps = TabTriggerSlotProps & { icon: LucideIcon; label: string; testID: string; round?: boolean };

export function TabButton({ icon: Icon, label, isFocused, testID, round, onPress, href: _href, ref: _ref, ...rest }: ButtonProps) {
  const { colors } = useTheme();
  const { rail } = useWindowLayout();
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
          ? [styles.round, rail && styles.roundRail, { backgroundColor: isFocused ? colors.accent : colors.ink, shadowColor: colors.shadow, opacity: pressed ? 0.85 : 1 }]
          : [rail ? styles.slotRail : styles.slot, { opacity: pressed ? 0.6 : 1 }]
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
  rail: { alignItems: 'center', gap: space.md },
  capsule: { width: RAIL_BUTTON, borderRadius: RAIL_BUTTON / 2, borderWidth: StyleSheet.hairlineWidth, paddingVertical: space.sm, ...shadow },
  slotRail: { height: 66, alignItems: 'center', justifyContent: 'center', gap: 5 },
  roundRail: { width: RAIL_BUTTON, height: RAIL_BUTTON, borderRadius: RAIL_BUTTON / 2 },
  label: { fontFamily: monoFamily, fontSize: 10, fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase' },
});
