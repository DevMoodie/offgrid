// Settings › Help and feedback: a pop-up that writes to us (features/support). It needs the internet and says so; a
// message that doesn't go stays in the pop-up, and nothing is queued.
import * as Network from 'expo-network';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AccessibilityInfo, BackHandler, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Card, Segmented, Text } from '@/components/ui';
import { Field } from '@/features/prepare/components';
import { sendSupport } from '@/features/support/send';
import { isEmail, MAX_MESSAGE, type Topic } from '@/features/support/support-core';
import { space, useTheme } from '@/theme';

export default function SupportPopup() {
  const { t } = useTranslation('settings');
  const { t: tc } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const net = Network.useNetworkState();
  const offline = net.isConnected === false || net.isInternetReachable === false;
  const [opened] = useState(() => performance.now());
  const [topic, setTopic] = useState<Topic>('problem');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'writing' | 'badEmail' | 'sending' | 'failed' | 'sent'>('writing');

  const typed = message.trim() !== '';
  // A stray tap or Android's back would throw the message away: with one typed, only "Not now" closes the pop-up.
  const locked = state === 'sending' || (typed && state !== 'sent');
  useEffect(() => {
    const back = BackHandler.addEventListener('hardwareBackPress', () => locked);
    return () => back.remove();
  }, [locked]);

  const problem = state === 'badEmail' ? t('support.badEmail') : offline ? t('support.offline') : state === 'failed' ? t('support.failed') : null;
  const news = state === 'sent' ? t('support.sentTitle') : problem;
  // Android reads the live regions below by itself.
  useEffect(() => {
    if (news && Platform.OS === 'ios') AccessibilityInfo.announceForAccessibility(news);
  }, [news]);

  const send = async () => {
    const address = email.trim();
    if (address && !isEmail(address)) return setState('badEmail');
    setState('sending');
    try {
      await sendSupport({ topic, message, email: address, elapsedMs: performance.now() - opened });
      setState('sent');
    } catch (e) {
      console.warn('[support] not sent', e);
      setState('failed');
    }
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: colors.overlay }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.content, { paddingTop: insets.top + space.lg, paddingBottom: insets.bottom + space.lg }]}>
        <Pressable style={StyleSheet.absoluteFill} accessible={false} onPress={() => !locked && router.back()} />
        <Card background={colors.bg} style={styles.card} testID="support-popup">
          {state === 'sent' ? (
            <>
              <Text variant="title2" accessibilityRole="header" accessibilityLiveRegion="polite">
                {t('support.sentTitle')}
              </Text>
              <Text color="textSecondary">{t('support.sentBody')}</Text>
              <Button testID="support-done" title={tc('actions.done')} onPress={() => router.back()} />
            </>
          ) : (
            <>
              <Text variant="title2" accessibilityRole="header">
                {t('support.title')}
              </Text>
              <Segmented<Topic>
                value={topic}
                onChange={setTopic}
                options={[
                  { value: 'problem', label: t('support.problem') },
                  { value: 'idea', label: t('support.idea') },
                ]}
              />
              <Field
                testID="support-message"
                label={t('support.message')}
                value={message}
                onChangeText={setMessage}
                maxLength={MAX_MESSAGE}
                editable={state !== 'sending'}
                multiline
              />
              <Field
                testID="support-email"
                label={t('support.email')}
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (state === 'badEmail') setState('writing');
                }}
                maxLength={254}
                editable={state !== 'sending'}
                keyboardType="email-address"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect={false}
              />
              <Text variant="footnote" color="textSecondary">
                {t('support.note')}
              </Text>
              {problem ? (
                <Text variant="callout" color="danger" accessibilityLiveRegion="polite" testID="support-problem">
                  {problem}
                </Text>
              ) : null}
              <Button testID="support-send" title={t('support.send')} loading={state === 'sending'} disabled={!typed} onPress={() => void send()} />
              <Button testID="support-close" title={t('support.notNow')} variant="ghost" disabled={state === 'sending'} onPress={() => router.back()} />
            </>
          )}
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: space.gutter },
  card: { width: '100%', maxWidth: 480, alignSelf: 'center', gap: space.md },
});
