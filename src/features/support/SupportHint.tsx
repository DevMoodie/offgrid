// The first visit to Settings: everything dark but the "Help and feedback" row, and a plate that says what it is for.
// The row opens the pop-up; a tap anywhere else closes this. Drawn inside the screen, not in a Modal: Settings is a sheet
// on iOS, and React Native can't tell where a sheet sits in the window, so a Modal's hole would miss the row.
import { useNavigation } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BackHandler, Pressable, StyleSheet, View, type HostInstance, type ScrollViewInstance } from 'react-native';

import { Button, Card, Text } from '@/components/ui';
import Storage from '@/db/kv';
import { space, useTheme } from '@/theme';

const SEEN = 'settings.supportHintSeen';

/** Once per phone. E2E builds, which also take screenshots, turn it off unless EXPO_PUBLIC_SUPPORT_HINT=on asks for it. */
const due = () => process.env.EXPO_PUBLIC_SUPPORT_HINT !== 'off' && Storage.getItemSync(SEEN) === null;

/** The row, measured inside the screen (`width` and `height` are the screen's). */
type Spot = { x: number; y: number; w: number; h: number; width: number; height: number };

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** On the first visit, brings the row to the middle of the screen and says where it is. */
export function useSupportHint() {
  const navigation = useNavigation();
  const frame = useRef<HostInstance>(null);
  const scroll = useRef<ScrollViewInstance>(null);
  const row = useRef<HostInstance>(null);
  const active = useRef(false);
  const [spot, setSpot] = useState<Spot | null>(null);

  const measure = useCallback(
    () =>
      new Promise<Spot>((resolve) =>
        frame.current?.measureInWindow((fx, fy, width, height) =>
          row.current?.measureInWindow((x, y, w, h) => resolve({ x: x - fx, y: y - fy, w, h, width, height })),
        ),
      ),
    [],
  );
  const place = useCallback(async () => {
    scroll.current?.scrollTo({ y: 0, animated: false });
    await wait(50);
    const from = await measure();
    scroll.current?.scrollTo({ y: Math.max(0, from.y - (from.height - from.h) / 2), animated: false });
    await wait(50);
    const at = await measure();
    // Closed, or gone to another screen, meanwhile.
    if (!active.current || !navigation.isFocused()) return;
    Storage.setItemSync(SEEN, '1');
    setSpot(at);
  }, [measure, navigation]);

  useEffect(() => {
    if (!due()) return;
    active.current = true;
    // Once the sheet is up.
    const timer = setTimeout(() => void place(), 400);
    return () => {
      active.current = false;
      clearTimeout(timer);
    };
  }, [place]);

  /** The screen turned or its content changed: the row is somewhere else. */
  const refresh = useCallback(() => {
    if (spot) void place();
  }, [spot, place]);
  const close = useCallback(() => {
    active.current = false;
    setSpot(null);
  }, []);
  return { frame, scroll, row, spot, refresh, close };
}

export function SupportHint({ spot, onOpen, onClose }: { spot: Spot; onOpen: () => void; onClose: () => void }) {
  const { t } = useTranslation('settings');
  const { colors } = useTheme();
  useEffect(() => {
    const back = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => back.remove();
  }, [onClose]);

  const dark = { position: 'absolute', backgroundColor: colors.overlay } as const;
  const right = spot.width - spot.x - spot.w;
  const bottom = spot.height - spot.y - spot.h;
  const below = spot.y + spot.h / 2 < spot.height / 2;
  return (
    <View style={StyleSheet.absoluteFill} accessibilityViewIsModal testID="support-hint">
      <View style={[dark, { left: 0, right: 0, top: 0, height: Math.max(spot.y, 0) }]} />
      <View style={[dark, { left: 0, right: 0, bottom: 0, height: Math.max(bottom, 0) }]} />
      <View style={[dark, { left: 0, width: spot.x, top: spot.y, height: spot.h }]} />
      <View style={[dark, { right: 0, width: right, top: spot.y, height: spot.h }]} />
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessible={false} />
      <Pressable
        testID="support-hint-row"
        accessibilityRole="button"
        accessibilityLabel={t('support.title')}
        onPress={onOpen}
        style={{ position: 'absolute', left: spot.x, right, top: spot.y, height: spot.h, borderWidth: 2, borderColor: colors.accent }}
      />
      <Card
        background={colors.surfaceAlt}
        style={[{ position: 'absolute', left: spot.x, right, gap: space.md }, below ? { top: spot.y + spot.h + space.md } : { bottom: bottom + spot.h + space.md }]}>
        <Text variant="callout">{t('support.hint')}</Text>
        <Button testID="support-hint-close" title={t('support.notNow')} variant="secondary" onPress={onClose} />
      </Card>
    </View>
  );
}
