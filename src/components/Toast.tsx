import * as Haptics from 'expo-haptics';
import { Check } from 'lucide-react-native';
import { useEffect } from 'react';
import { AccessibilityInfo, Platform, StyleSheet, View } from 'react-native';
import Animated, { FadeOutDown, withSpring, type EntryAnimationsValues } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FullWindowOverlay } from 'react-native-screens';
import { create } from 'zustand';

import { TAB_BAR_HEIGHT } from '@/components/TabBar';
import { Text } from '@/components/ui';
import { radius, space, useTheme } from '@/theme';

type Toast = { id: number; message: string };

const useToasts = create<{ current: Toast | null; show: (m: string) => void; hide: () => void }>((set) => ({
  current: null,
  show: (message) => set({ current: { id: Date.now(), message } }),
  hide: () => set({ current: null }),
}));

export function showToast(message: string, haptic = true) {
  if (haptic) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  useToasts.getState().show(message);
  // The pill's live region only speaks on Android: VoiceOver needs an explicit announcement.
  if (Platform.OS === 'ios') AccessibilityInfo.announceForAccessibilityWithOptions(message, { queue: true });
}

// Rises from below the screen and settles, fully opaque the whole time: FadeInDown.springify() springs the opacity
// too, and the bar flickered translucent as it bounced.
function enterFromBottom(values: EntryAnimationsValues) {
  'worklet';
  return {
    initialValues: { transform: [{ translateY: values.windowHeight - values.targetOriginY }] },
    animations: { transform: [{ translateY: withSpring(0, { damping: 18, stiffness: 180 }) }] },
  };
}

// Form sheets and modals are native view controllers presented above the whole React tree, so a pill
// drawn at the root sat under their dimmed backdrop. On iOS the pill lives in its own window above
// them; the overlay stays mounted so the exit animation can play, and passes touches through.
// Its container is an accessibility-modal view by default, which hides the whole app behind it from
// VoiceOver and from the XCTest snapshot Maestro reads (every E2E flow saw an empty screen): turn that off.
// Android draws its sheets inside the activity's view tree (FullWindowOverlay is iOS-only).
/** Snackbar that rises from the bottom, just above the tab bar. Mount once at the root. */
export function ToastHost() {
  if (Platform.OS !== 'ios') return <ToastPill />;
  return (
    <FullWindowOverlay unstable_accessibilityContainerViewIsModal={false}>
      <ToastPill />
    </FullWindowOverlay>
  );
}

function ToastPill() {
  const toast = useToasts((s) => s.current);
  const hide = useToasts((s) => s.hide);
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(hide, 3200);
    return () => clearTimeout(timer);
  }, [toast, hide]);

  if (!toast) return null;
  // Lines up just above the tab bar (same bottom spacing as `TabBar`); over a modal it floats at the same height.
  const bottom = Math.max(insets.bottom - space.sm, space.md) + TAB_BAR_HEIGHT + space.md;
  return (
    <Animated.View
      key={toast.id}
      entering={enterFromBottom}
      exiting={FadeOutDown.duration(200)}
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[styles.toast, { bottom, right: space.gutter + insets.right, backgroundColor: colors.ink, shadowColor: colors.shadow }]}>
      <View style={[styles.badge, { backgroundColor: colors.accent }]}>
        <Check size={14} color={colors.onAccent} strokeWidth={3} />
      </View>
      <Text variant="footnote" weight="600" tint={colors.onInk} numberOfLines={2} style={{ flex: 1 }}>
        {toast.message}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: space.gutter,
    right: space.gutter,
    minHeight: 52,
    borderRadius: radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingLeft: space.md,
    paddingRight: space.lg,
    paddingVertical: space.md,
    shadowOpacity: 0.22,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  badge: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
});
