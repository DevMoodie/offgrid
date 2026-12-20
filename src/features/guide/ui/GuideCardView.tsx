import { Info } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Badge, Card, ListGroup, ListRow, Row, Screen, SectionHeader, Text } from '@/components/ui';
import { Markdown } from '@/features/assistant/ui/Markdown';
import { useEmergencyNumber } from '@/features/maps/emergency';
import { space, useTheme } from '@/theme';

import { getGuideCard } from '../guide';
import { cardBody, cardLang, cardNotes, cardText, provenance, type GuideLang } from '../guide-core';

/** One card of the emergency guide: its text as the source has it (the local number for a US 911), the notes of ours outside it, and where it comes from. `titled` when no header names it (beside the guide's list, in the assistant's source column). */
export function GuideCardView({ id, titled, onOpen }: { id: string; titled?: boolean; onOpen: (id: string) => void }) {
  const { t, i18n } = useTranslation('guide');
  const { colors } = useTheme();
  const { number, country } = useEmergencyNumber();
  const appLang = i18n.language as GuideLang;
  const card = getGuideCard(id);
  if (!card) return null;
  const lang = cardLang(card, appLang);
  const text = cardText(card, lang);
  const notes = cardNotes(card, lang, number, country);
  const notice =
    text.kind === 'own' ? t('ownNotice') : text.kind === 'translation' ? t(text.translatedFrom === 'es' ? 'translationNoticeEs' : 'translationNotice') : null;

  return (
    // A key per card: another one opens from its first line, not where the last was left.
    <Screen key={id} contentInsetAdjustmentBehavior={titled ? 'never' : 'automatic'} style={{ flex: 1 }} contentStyle={titled ? { paddingTop: space.xl } : undefined}>
      {titled ? (
        <Text variant="display" accessibilityRole="header" style={{ marginBottom: space.md }}>
          {text.title}
        </Text>
      ) : null}
      {appLang !== lang ? (
        <Text variant="footnote" color="warning" style={{ marginBottom: space.md }}>
          {t('untranslated')}
        </Text>
      ) : null}
      {card.vital ? (
        <View style={{ alignSelf: 'flex-start', marginBottom: space.md }}>
          <Badge label={t('vital')} tone="danger" />
        </View>
      ) : null}
      <Markdown text={cardBody(card, lang, number)} />
      {card.health ? (
        <Text variant="caption" color="textTertiary" style={{ marginTop: space.md }}>
          {t('common:health.disclaimer')}
        </Text>
      ) : null}

      {notes.length ? (
        <Card style={{ marginTop: space.xl, gap: space.sm }} testID="guide-notes">
          <Row gap={space.sm}>
            <Info size={16} color={colors.accent} />
            <Text variant="footnote" weight="600" color="textSecondary">
              {t('noteBy')}
            </Text>
          </Row>
          {notes.map((n) => (
            <Text key={n} variant="callout">
              {n}
            </Text>
          ))}
        </Card>
      ) : null}

      <SectionHeader title={t('source')} />
      <View style={{ gap: space.sm }}>
        {notice ? (
          <Text variant="footnote" weight="600">
            {notice}
          </Text>
        ) : null}
        <Text variant="footnote" color="textSecondary" selectable>
          {provenance(text, lang)}
        </Text>
        {text.sources.map((s) => (
          <Text key={s.url} variant="caption" color="textTertiary" selectable>
            {s.url}
          </Text>
        ))}
        <Text variant="caption" color="textSecondary" selectable>
          {t('licence')}: {text.licence}
        </Text>
      </View>

      {card.see.length ? (
        <>
          <SectionHeader title={t('related')} />
          <ListGroup>
            {card.see.flatMap((sid) => {
              const other = getGuideCard(sid);
              return other
                ? [<ListRow key={sid} title={cardText(other, appLang).title} chevron onPress={() => onOpen(sid)} />]
                : [];
            })}
          </ListGroup>
        </>
      ) : null}
    </Screen>
  );
}
