// The guide on any window, for its two routes (the list and a card). A phone shows one at a time; a wide window the
// list beside the open card; a folding phone standing on a table the card's steps.
import { router, Stack, useNavigation } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SideRail } from '@/components/TabBar';
import { ChevronBack, IconButton, Row, Text } from '@/components/ui';
import { useWindowLayout } from '@/lib/window';
import { radius, space, useTheme } from '@/theme';

import { getGuideCard, guideCards } from '../guide';
import { cardLang, cardText, type GuideLang } from '../guide-core';
import { GuideCardView } from './GuideCardView';
import { GuideList } from './GuideList';
import { GuideSteps } from './GuideSteps';

const push = (id: string) => router.push({ pathname: '/guide/[id]', params: { id } });

/** `id`: the card its route names; none on the list's. */
export function GuideBrowser({ id: asked }: { id?: string }) {
  // A card this phone doesn't have (health ones, on Android) opens nothing: the list is there.
  const id = asked && getGuideCard(asked) ? asked : undefined;
  const { t, i18n } = useTranslation('guide');
  const { t: tc } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { rail, columns, split, pane, tableTop } = useWindowLayout();
  const navigation = useNavigation();
  const [picked, setPicked] = useState<string | null>(null);
  const [whole, setWhole] = useState(false);

  // An open Duo closed, or an iPad window made narrow, with a card picked beside the list: it stays on screen.
  const wasSplit = useRef(split);
  useEffect(() => {
    const narrowed = wasSplit.current && !split;
    wasSplit.current = split;
    if (narrowed && picked && picked !== id && navigation.isFocused()) push(picked);
  }, [split, picked, id, navigation]);
  // Stood up again later, the steps are back.
  if (whole && tableTop === null) setWhole(false);

  const open = picked ?? id ?? guideCards()[0]?.id;
  const card = getGuideCard(split ? open : (id ?? ''));
  const title = card && !split ? cardText(card, cardLang(card, i18n.language as GuideLang)).title : t('title');

  // Beside the list, only a card that was chosen: the first one is open by itself.
  const steps = split ? (picked ?? id) : id;
  if (steps && tableTop !== null && !whole) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <GuideSteps key={steps} id={steps} fold={tableTop} onWhole={() => setWhole(true)} />
      </>
    );
  }

  if (split && open) {
    return (
      <View style={{ flex: 1, flexDirection: 'row', backgroundColor: colors.bg }}>
        <Stack.Screen options={{ title: t('title'), headerShown: !rail }} />
        {rail ? <SideRail active="library" /> : null}
        <View style={{ width: columns ? pane : 300 }}>
          {rail ? (
            <Row gap={space.xs} style={{ paddingTop: insets.top + space.lg, paddingHorizontal: space.sm }}>
              <IconButton testID="BackButton" icon={ChevronBack} variant="plain" accessibilityLabel={tc('actions.back')} onPress={() => router.back()} />
              <Text variant="title1" accessibilityRole="header" numberOfLines={1} adjustsFontSizeToFit style={{ flex: 1 }}>
                {t('title')}
              </Text>
            </Row>
          ) : null}
          <GuideList beside selected={open} onOpen={setPicked} />
        </View>
        <View
          style={{
            flex: 1,
            marginTop: rail ? insets.top + space.lg : space.sm,
            marginBottom: Math.max(insets.bottom, space.lg),
            marginEnd: space.xl,
            borderRadius: radius.xl,
            overflow: 'hidden',
            backgroundColor: colors.surfaceAlt,
          }}>
          <GuideCardView id={open} titled onOpen={setPicked} />
        </View>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title, headerShown: true }} />
      {id ? <GuideCardView id={id} onOpen={push} /> : <GuideList onOpen={push} />}
    </>
  );
}
