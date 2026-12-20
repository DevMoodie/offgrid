import { router } from 'expo-router';

import { ConversationList } from '@/features/assistant/ui/ConversationList';

/** The conversations sheet; a wide window has the list beside the chat instead. */
export default function ConversationsScreen() {
  return <ConversationList onDone={() => router.back()} />;
}
