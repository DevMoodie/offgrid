// The welcome step's four questions: what the app answers with no internet, each with a glimpse of the answer (a route
// on the map, a guide, the assistant, the family plan). They open one after another by themselves until someone taps
// one; with Reduce Motion or a screen reader on, only by tapping.
import { Check, Map, MessageSquareText, Stethoscope, Users, type LucideIcon } from 'lucide-react-native';
import { useEffect, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { PressableScale, Row, Text } from '@/components/ui';
import { HEALTH_FEATURES } from '@/lib/health';
import { motion, radius, space, useTheme } from '@/theme';

/** Long enough to read the longest answer. */
const OPEN_MS = 4500;

type Question = { key: string; icon: LucideIcon; by: string; answer: ReactNode };

export function Questions() {
  const { t } = useTranslation('home');
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(0);
  const [auto, setAuto] = useState(!reduceMotion);

  const questions: Question[] = [
    { key: 'map', icon: Map, by: t('ready.mapAny'), answer: <MapAnswer /> },
    ...(HEALTH_FEATURES
      ? [{ key: 'burn', icon: Stethoscope, by: t('ready.guides'), answer: <Steps items={[t('onboarding.burn1'), t('onboarding.burn2'), t('onboarding.burn3')]} /> }]
      : []),
    { key: 'water', icon: MessageSquareText, by: t('ready.assistant'), answer: <Chat /> },
    { key: 'family', icon: Users, by: t('ready.plan'), answer: <Plan /> },
  ];
  const count = questions.length;

  useEffect(() => {
    AccessibilityInfo.isScreenReaderEnabled()
      .then((on) => on && setAuto(false))
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (!auto) return;
    const timer = setTimeout(() => setOpen((open + 1) % count), OPEN_MS);
    return () => clearTimeout(timer);
  }, [auto, open, count]);

  return (
    <View style={{ gap: space.sm }}>
      {questions.map((q, i) => (
        <QuestionTile
          key={q.key}
          testID={`onboarding-q-${q.key}`}
          icon={q.icon}
          title={t(`onboarding.q.${q.key}`)}
          by={q.by}
          open={i === open}
          onPress={() => {
            setAuto(false);
            setOpen(i);
          }}>
          {q.answer}
        </QuestionTile>
      ))}
    </View>
  );
}

function QuestionTile({
  icon: Icon,
  title,
  by,
  open,
  onPress,
  testID,
  children,
}: {
  icon: LucideIcon;
  title: string;
  by: string;
  open: boolean;
  onPress: () => void;
  testID: string;
  children: ReactNode;
}) {
  const { colors } = useTheme();
  // The answer is always laid out (out of the flow), so the tile knows how far to open.
  const [height, setHeight] = useState(0);
  const panel = useAnimatedStyle(
    () => ({
      height: withTiming(open ? height : 0, { duration: motion.screen }),
      opacity: withTiming(open ? 1 : 0, { duration: motion.screen }),
    }),
    [open, height],
  );
  return (
    <View style={[styles.tile, { backgroundColor: colors.surface }]}>
      <PressableScale
        testID={testID}
        haptic="selection"
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={`${title} ${by}`}
        onPress={onPress}
        style={styles.question}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="title3">{title}</Text>
          <Text variant="footnote" color="textSecondary">
            {by}
          </Text>
        </View>
        <Icon size={24} color={colors.accent} strokeWidth={1.9} />
      </PressableScale>
      <Animated.View
        style={[{ overflow: 'hidden' }, panel]}
        accessibilityElementsHidden={!open}
        importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}>
        <View style={styles.answer} onLayout={(e) => setHeight(e.nativeEvent.layout.height)}>
          {children}
        </View>
      </Animated.View>
    </View>
  );
}

/** A drawn map: you, the route and the hospital at its end. */
function MapAnswer() {
  const { colors } = useTheme();
  return (
    <View style={[styles.map, { backgroundColor: colors.mapBg }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width="100%" height="100%" viewBox="0 0 350 150" preserveAspectRatio="xMidYMid slice">
        <Path d="M-60 128 C60 96 90 150 170 122 S290 118 410 140 V170 H-60Z" fill={colors.mapWater} />
        {['M-60 26 C60 6 120 46 200 16 S320 -14 410 6', 'M-60 46 C70 28 130 64 210 36 S320 12 410 30'].map((d) => (
          <Path key={d} d={d} fill="none" stroke={colors.mapLine} strokeWidth={1.3} />
        ))}
        {['M-60 92 C60 78 110 104 180 76 S300 58 410 66', 'M118 -20 C130 10 100 50 124 96 L112 170', 'M258 -20 V22 L262 62 L276 170'].map((d) => (
          <Path key={d} d={d} fill="none" stroke={colors.mapRoad} strokeWidth={8} strokeLinecap="round" />
        ))}
        <Path d="M60 88 C90 88 130 98 180 76 S240 62 262 62 L258 26" fill="none" stroke={colors.accent} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <Circle cx={60} cy={88} r={15} fill={colors.location} fillOpacity={0.2} />
        <Circle cx={60} cy={88} r={7.5} fill={colors.location} stroke={colors.onLocation} strokeWidth={3} />
        <Rect x={243} y={8} width={30} height={30} rx={9} fill={colors.call} />
        <Path d="M258 15 V31 M250 23 H266" stroke={colors.onCall} strokeWidth={4} strokeLinecap="round" />
      </Svg>
    </View>
  );
}

function Steps({ items }: { items: string[] }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.sheet, { backgroundColor: colors.surfaceAlt }]}>
      {items.map((item, i) => (
        <Row key={item} gap={space.sm} align="flex-start">
          <Text variant="callout" weight="700" color="accent" tabular>
            {i + 1}
          </Text>
          <Text variant="callout" style={{ flex: 1 }}>
            {item}
          </Text>
        </Row>
      ))}
    </View>
  );
}

function Chat() {
  const { t } = useTranslation('home');
  const { colors } = useTheme();
  return (
    <View style={{ gap: space.sm }}>
      <View style={[styles.bubble, { alignSelf: 'flex-end', backgroundColor: colors.ink, borderBottomEndRadius: space.xs }]}>
        <Text variant="callout" color="onInk">
          {t('onboarding.waterAsk')}
        </Text>
      </View>
      <View style={[styles.bubble, { alignSelf: 'flex-start', backgroundColor: colors.surfaceAlt, borderBottomStartRadius: space.xs }]}>
        <Text variant="callout">{t('onboarding.waterAnswer')}</Text>
      </View>
    </View>
  );
}

function Plan() {
  const { t } = useTranslation('home');
  const { colors } = useTheme();
  const items = [
    { label: t('onboarding.plan1'), done: true },
    { label: t('onboarding.plan2'), done: true },
    { label: t('onboarding.plan3'), done: false },
  ];
  return (
    <View style={[styles.sheet, { backgroundColor: colors.surfaceAlt }]}>
      {items.map(({ label, done }) => (
        <Row key={label} gap={space.sm}>
          <View style={[styles.tick, done ? { backgroundColor: colors.ink, borderColor: colors.ink } : { borderColor: colors.textTertiary }]}>
            {done ? <Check size={12} color={colors.onInk} strokeWidth={3.5} /> : null}
          </View>
          <Text variant="callout" style={{ flex: 1 }}>
            {label}
          </Text>
        </Row>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { borderRadius: radius.lg, borderCurve: 'continuous', paddingHorizontal: space.lg },
  question: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.md },
  answer: { position: 'absolute', top: 0, left: 0, right: 0, paddingBottom: space.lg },
  map: { height: 150, borderRadius: radius.md, borderCurve: 'continuous', overflow: 'hidden' },
  sheet: { borderRadius: radius.md, borderCurve: 'continuous', padding: space.md, gap: space.sm },
  bubble: { maxWidth: '88%', borderRadius: radius.md, paddingHorizontal: space.md, paddingVertical: space.sm },
  tick: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
});
