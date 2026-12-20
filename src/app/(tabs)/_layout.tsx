import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { BookOpen, House, Map as MapIcon, MessageCircle } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { TabBar, TabButton, TabsSafeArea } from '@/components/TabBar';
import { useWindowLayout } from '@/lib/window';
import { useTheme } from '@/theme';

// testIDs keep the SF Symbol names the native tab bar exposed, which the E2E tab subflows tap.
export default function TabsLayout() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { rail } = useWindowLayout();
  return (
    // The bar is the second child below the screens or beside them: turning the iPad must not remount them.
    <Tabs style={{ flex: 1, flexDirection: rail ? 'row-reverse' : 'column', backgroundColor: colors.bg }}>
      <TabsSafeArea>
        <View style={{ flex: 1 }}>
          <TabSlot />
        </View>
      </TabsSafeArea>
      <TabList asChild>
        <TabBar>
          <TabTrigger name="(home)" href="/" asChild>
            <TabButton icon={House} label={t('tabs.home')} testID="house" />
          </TabTrigger>
          <TabTrigger name="maps" href="/maps" asChild>
            <TabButton icon={MapIcon} label={t('tabs.maps')} testID="map" />
          </TabTrigger>
          <TabTrigger name="library" href="/library" asChild>
            <TabButton icon={BookOpen} label={t('tabs.library')} testID="books.vertical" />
          </TabTrigger>
          <TabTrigger name="assistant" href="/assistant" asChild>
            <TabButton icon={MessageCircle} label={t('tabs.assistant')} testID="text.bubble" round />
          </TabTrigger>
        </TabBar>
      </TabList>
    </Tabs>
  );
}
