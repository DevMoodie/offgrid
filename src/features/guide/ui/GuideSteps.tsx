// A card one step at a time, for a folding phone standing half open on a table while both hands are busy: the step in
// large type on the upper half, big buttons and what comes next on the lower one, nothing across the fold.
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, ArrowRight, List, Phone } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { I18nManager, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, PressableScale, Row, Text } from '@/components/ui';
import { InlineNodes } from '@/features/assistant/ui/Markdown';
import { callPhones } from '@/features/maps/call';
import { useEmergencyNumber } from '@/features/maps/emergency';
import { radius, space, useTheme } from '@/theme';

import { getGuideCard } from '../guide';
import { cardBody, cardLang, cardText, type GuideLang } from '../guide-core';
import { cardSteps, plain } from '../steps-core';

/** Large enough to read from a step away, small enough that most steps fit whole (the rest scroll). */
function stepSize(length: number): number {
  return length < 90 ? 44 : length < 170 ? 34 : length < 280 ? 27 : 22;
}

export function GuideSteps({ id, fold, onWhole }: { id: string; /** Where the lower half starts. */ fold: number; onWhole: () => void }) {
  const { t, i18n } = useTranslation('guide');
  const { t: tc } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { number } = useEmergencyNumber();
  // A Galaxy Z Fold's lower half is half the height of an iPhone Duo's: smaller buttons and one line of what comes next.
  const short = useWindowDimensions().height - fold < 400;
  const [at, setAt] = useState(0);
  const card = getGuideCard(id);
  const lang = card ? cardLang(card, i18n.language as GuideLang) : 'en';
  const steps = useMemo(() => (card ? cardSteps(cardBody(card, lang, number)) : []), [card, lang, number]);
  const step = steps[at];
  if (!card || !step) return null;
  const size = stepSize(plain(step.text).length);
  const next = steps[at + 1];
  const Back = I18nManager.isRTL ? ArrowRight : ArrowLeft;
  const Next = I18nManager.isRTL ? ArrowLeft : ArrowRight;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style="light" />
      <View style={[styles.top, { height: fold, backgroundColor: colors.panel, paddingTop: insets.top + space.lg }]}>
        <Row gap={space.md}>
          <Text variant="overline" color="onPanel" numberOfLines={1} style={{ flex: 1 }}>
            {cardText(card, lang).title}
          </Text>
          <Text variant="overline" color="onPanel" testID="guide-step-count">
            {tc('home:onboarding.stepOf', { n: at + 1, total: steps.length })}
          </Text>
        </Row>
        <ScrollView key={at} style={{ flex: 1 }} contentContainerStyle={styles.step} showsVerticalScrollIndicator={false}>
          <View accessibilityLiveRegion="polite" style={{ gap: space.md }}>
            {step.lead.map((l, i) => (
              <Text key={i} variant="headline" color="onPanel" style={{ opacity: 0.8 }}>
                <InlineNodes nodes={l} />
              </Text>
            ))}
            <Text variant="display" color="onPanel" testID="guide-step" style={{ fontSize: size, lineHeight: size * 1.18 }}>
              <InlineNodes nodes={step.text} />
            </Text>
          </View>
        </ScrollView>
        <View style={[styles.progress, { backgroundColor: colors.textSecondary }]}>
          <View style={{ flex: at + 1, backgroundColor: colors.accentOnPanel }} />
          <View style={{ flex: steps.length - at - 1 }} />
        </View>
      </View>

      <View style={[styles.bottom, short && { paddingTop: space.lg }, { paddingBottom: insets.bottom + space.lg }]}>
        <Row gap={space.md} align="stretch" style={{ height: short ? 92 : 132 }}>
          <PressableScale
            testID="guide-step-back"
            accessibilityRole="button"
            accessibilityLabel={tc('actions.back')}
            accessibilityState={{ disabled: at === 0 }}
            disabled={at === 0}
            onPress={() => setAt(at - 1)}
            style={[styles.big, { flex: 1, backgroundColor: colors.surface, opacity: at ? 1 : 0.4 }]}>
            <Back size={28} color={colors.text} strokeWidth={2.4} />
            <Text variant="title2">{tc('actions.back')}</Text>
          </PressableScale>
          <PressableScale
            testID="guide-step-next"
            accessibilityRole="button"
            accessibilityLabel={tc('home:onboarding.next')}
            accessibilityState={{ disabled: !next }}
            disabled={!next}
            onPress={() => setAt(at + 1)}
            style={[styles.big, { flex: 1.5, backgroundColor: colors.accent, opacity: next ? 1 : 0.4 }]}>
            <Text variant="title1" color="onAccent">
              {tc('home:onboarding.next')}
            </Text>
            <Next size={32} color={colors.onAccent} strokeWidth={2.4} />
          </PressableScale>
        </Row>
        {next ? (
          <View style={[styles.next, short && { padding: space.md }, { backgroundColor: colors.surface }]}>
            <Text variant="overline" color="textSecondary">
              {tc('home:onboarding.next')}
            </Text>
            <Text variant={short ? 'callout' : 'title3'} numberOfLines={short ? 1 : 3}>
              <InlineNodes nodes={next.text} />
            </Text>
          </View>
        ) : null}
        <View style={{ flex: 1 }} />
        <Row gap={space.md}>
          <Button title={tc('home:crisis.call', { number })} icon={Phone} variant="danger" size="lg" style={{ flex: 1 }} onPress={() => callPhones(number)} />
          <Button testID="guide-whole" title={t('whole')} icon={List} variant="secondary" size="lg" style={{ flex: 1 }} onPress={onWhole} />
        </Row>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  top: { paddingHorizontal: space.xxxl, paddingBottom: space.xxl, gap: space.md },
  step: { flexGrow: 1, justifyContent: 'center' },
  progress: { flexDirection: 'row', height: 6, borderRadius: radius.pill, overflow: 'hidden' },
  bottom: { flex: 1, paddingTop: space.xxl, paddingHorizontal: space.xxl, gap: space.md },
  big: { borderRadius: radius.xl, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.md },
  next: { borderRadius: radius.xl, padding: space.lg, gap: space.xs },
});
