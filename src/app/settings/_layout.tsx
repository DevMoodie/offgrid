import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useStackOptions } from '@/components/navigation';
import { screenLayout } from '@/components/screen-layout';

export default function Layout() {
  const { t } = useTranslation('settings');
  return (
    <Stack screenOptions={useStackOptions()} screenLayout={screenLayout}>
      <Stack.Screen name="index" options={{ title: t('title') }} />
      <Stack.Screen name="country" options={{ title: t('country') }} />
      <Stack.Screen name="alerts" options={{ title: t('alerts:settings.row') }} />
      <Stack.Screen name="credits" options={{ title: t('credits') }} />
      <Stack.Screen name="packages" options={{ title: t('creditsJs') }} />
      <Stack.Screen name="license" options={{ title: '' }} />
      <Stack.Screen
        name="support"
        options={{ headerShown: false, presentation: 'transparentModal', animation: 'fade', contentStyle: { backgroundColor: 'transparent' } }}
      />
    </Stack>
  );
}
