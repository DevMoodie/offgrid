import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useStackOptions } from '@/components/navigation';
import { screenLayout } from '@/components/screen-layout';

// A link from another tab opens its page over this one (`withAnchor`), or the tab would have no way back to it.
export const unstable_settings = { anchor: 'index' };

export default function Layout() {
  const { t } = useTranslation();
  const { t: ta } = useTranslation('assistant');
  return (
    <Stack screenOptions={useStackOptions()} screenLayout={screenLayout}>
      <Stack.Screen name="index" options={{ title: t('tabs.assistant') }} />
      <Stack.Screen name="models" options={{ title: ta('models.title') }} />
      <Stack.Screen
        name="conversations"
        options={{
          title: ta('conversations.title'),
          presentation: 'formSheet',
          sheetAllowedDetents: [0.6, 1],
          sheetGrabberVisible: true,
        }}
      />
    </Stack>
  );
}
