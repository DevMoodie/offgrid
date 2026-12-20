import { useLocalSearchParams } from 'expo-router';

import { GuideBrowser } from '@/features/guide/ui/GuideBrowser';

/** One card of the emergency guide. */
export default function GuideCardScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <GuideBrowser id={id} />;
}
