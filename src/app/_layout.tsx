import { directionReload } from '@/i18n';

import { DarkTheme, DefaultTheme, router, Stack, ThemeProvider, useNavigationContainerRef, type ErrorBoundaryProps } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { AlertTriangle } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Appearance, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { setNavigatorReadyCheck, whenNavigatorReady } from '@/components/navigation';
import { screenLayout } from '@/components/screen-layout';
import { ToastHost } from '@/components/Toast';
import { EmptyState } from '@/components/ui';
import { bootstrap } from '@/features/bootstrap';
import { reloadWhenIdle } from '@/i18n/reload';
import { FoldProbe } from '@/lib/window';
import { useSettings } from '@/stores/settings';
import { displayFamily, useTheme } from '@/theme';

SplashScreen.preventAutoHideAsync();

/** A render error anywhere (a malformed deep link, a bug) shows this instead of closing the app. */
export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.bg }}>
      <EmptyState
        icon={AlertTriangle}
        hue="medicine"
        title={t('errors.generic')}
        body={t('errors.screenFailed')}
        action={t('actions.retry')}
        onAction={() => void retry()}
      />
    </View>
  );
}

/** Behind the splash screen, with nothing drawn: the app comes back laid out the right way. */
function DirectionReload() {
  useEffect(() => reloadWhenIdle('Layout direction changed'), []);
  return null;
}

export default function RootLayout() {
  return directionReload ? <DirectionReload /> : <App />;
}

function App() {
  const { colors, scheme } = useTheme();
  const appearance = useSettings((s) => s.appearance);
  const { t } = useTranslation();
  const navigation = useNavigationContainerRef();
  // First run: setup opens under a plain cover, so Home never shows before it. The splash screen alone doesn't do it:
  // it isn't back when a language picked in setup reloads the app (i18n/index.ts).
  const [covered, setCovered] = useState(() => !useSettings.getState().onboarded);

  useEffect(() => {
    setNavigatorReadyCheck(() => navigation.isReady());
    bootstrap().finally(() => {
      // Settings are already hydrated: the store reads them synchronously (lib/kv.ts).
      if (useSettings.getState().onboarded) {
        SplashScreen.hideAsync();
        return;
      }
      // A push before the root navigator is ready is dropped: whenNavigatorReady waits for it.
      whenNavigatorReady(() => {
        router.push({ pathname: '/onboarding', params: { firstRun: '1' } });
        setTimeout(() => {
          setCovered(false);
          SplashScreen.hideAsync();
        }, 150);
      });
    });
  }, [navigation]);

  // React Native's override reaches the native parts too (keyboard, alerts, sheets), and useTheme() reads it back.
  useEffect(() => Appearance.setColorScheme(appearance), [appearance]);
  // The window behind the app (seen while it rotates or resizes): app.json can only give it the light one.
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.bg).catch(() => {});
  }, [colors.bg]);

  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const navTheme = {
    ...base,
    colors: { ...base.colors, background: colors.bg, card: colors.bg, text: colors.text, border: colors.border, primary: colors.accent },
  };

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.bg }}>
      <ThemeProvider value={navTheme}>
        <Stack
          screenOptions={{
            headerTitleStyle: { fontFamily: displayFamily, fontWeight: '600' },
            headerLargeTitleStyle: { fontFamily: displayFamily, fontWeight: '700' },
            headerBackButtonDisplayMode: 'minimal',
            headerShadowVisible: false,
            headerStyle: { backgroundColor: colors.bg },
            contentStyle: { backgroundColor: colors.bg },
            headerTintColor: colors.text,
          }}
          // The tabs' own stacks and the settings' do it for their screens.
          screenLayout={(p) => (p.route.name === '(tabs)' || p.route.name === 'settings' ? p.children : screenLayout(p))}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="downloads"
            options={{ title: t('downloads.title'), presentation: 'formSheet', sheetAllowedDetents: [0.6, 1], sheetGrabberVisible: true }}
          />
          <Stack.Screen
            name="updates"
            options={{ title: t('updates:title'), presentation: 'formSheet', sheetAllowedDetents: [0.6, 1], sheetGrabberVisible: true }}
          />
          <Stack.Screen name="settings" options={{ headerShown: false, presentation: 'modal' }} />
          {/* On the first run a plain screen: a modal slides away and back up when a language reloads the app. */}
          <Stack.Screen
            name="onboarding"
            options={({ route }) => ({
              headerShown: false,
              gestureEnabled: false,
              ...((route.params as { firstRun?: string } | undefined)?.firstRun ? { animation: 'none' } : { presentation: 'fullScreenModal' }),
            })}
          />
          <Stack.Screen name="reader/[itemId]" options={{ title: '' }} />
          <Stack.Screen name="search" options={{ title: t('reader:globalSearch') }} />
          <Stack.Screen name="guide/index" options={{ title: t('guide:title') }} />
          <Stack.Screen name="guide/[id]" options={{ title: '' }} />
          <Stack.Screen name="alerts/index" options={{ title: t('alerts:title') }} />
          <Stack.Screen name="alerts/[id]" options={{ title: '' }} />
        </Stack>
        {covered ? <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.bg }]} /> : null}
        <FoldProbe />
        <ToastHost />
        <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
