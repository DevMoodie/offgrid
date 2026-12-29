import Constants from 'expo-constants';
import { router, Stack } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { Database, GraduationCap, LifeBuoy, Map, Scale, ShieldCheck, MessageSquareText, Trash2, Wand2 } from 'lucide-react-native';
import { Alert, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Chip, IconBadge, LanguagePicker, ListGroup, ListRow, Row, Screen, SectionHeader, Segmented, StackedBar, Switch, Text } from '@/components/ui';
import { searchIndexBytes } from '@/db';
import { useAlertsState } from '@/features/alerts/state';
import { removeItem, useItems, type InstalledItem } from '@/features/content/items';
import { clearHistory } from '@/features/library/history';
import { removeCountry, useCountries, type CountryState } from '@/features/maps/countries';
import { getRegion, regionName } from '@/features/maps/regions';
import { SupportHint, useSupportHint } from '@/features/support/SupportHint';
import { formatBytes, useMeasurementSystem } from '@/lib/format';
import type { UnitsPreference } from '@/lib/units';
import { freeBytes, totalBytes } from '@/lib/storage';
import { useSettings, type Appearance, type CatalogLanguage } from '@/stores/settings';
import { displayFamily, space, useTheme } from '@/theme';

const PRIVACY_URL = 'https://offgrid-58547.web.app/privacy.html';

export default function SettingsScreen() {
  const { t, i18n } = useTranslation('settings');
  const { t: tc } = useTranslation();
  const { colors } = useTheme();
  const s = useSettings();
  const alertsOn = useAlertsState((st) => st.enabled);
  const lang = i18n.language;
  const items = useItems();
  const { countries, otherMaps } = useCountries();
  // The map search index too: up to ~1 GB per country, and not part of any item's size.
  const used = items.reduce((sum, i) => sum + i.sizeBytes, 0) + searchIndexBytes();
  const free = freeBytes();
  const total = totalBytes();
  // Everything else on the phone (other apps, the system): never below 0 if the sizes disagree a little.
  const other = Math.max(0, total - free - used);
  const region = s.country ? getRegion(s.country) : undefined;
  const system = useMeasurementSystem();
  const unitsNote = s.units !== 'auto' ? 'unitsFixed' : s.country ? 'unitsByCountry' : 'unitsByDevice';
  const zims = items.filter((i) => i.kind === 'zim');
  const models = items.filter((i) => i.kind === 'model');

  const toggleContentLang = (l: CatalogLanguage) => {
    const next = s.contentLanguages.includes(l) ? s.contentLanguages.filter((x) => x !== l) : [...s.contentLanguages, l];
    if (next.length) s.setContentLanguages(next);
  };

  const confirm = (title: string, size: number, onDelete: () => void) =>
    Alert.alert(title, t('deleteConfirm', { title, size: formatBytes(size, undefined, lang) }), [
      { text: tc('actions.cancel'), style: 'cancel' },
      { text: tc('actions.delete'), style: 'destructive', onPress: onDelete },
    ]);
  const deleteItem = (item: InstalledItem) => confirm(item.title, item.sizeBytes, () => void removeItem(item.id));
  const deleteCountry = (c: CountryState) => confirm(c.title, c.sizeBytes, () => void removeCountry(c));
  const trash = <Trash2 size={18} color={colors.textTertiary} />;

  const { frame, scroll, row: supportRow, spot, refresh, close: closeHint } = useSupportHint();

  const screen = (
    <Screen ref={scroll} onContentSizeChange={refresh}>
      <SectionHeader title={t('general')} style={{ marginTop: space.sm }} />
      <ListGroup>
        <View style={{ padding: space.lg, gap: space.md }}>
          <Text variant="headline">{t('language')}</Text>
          <LanguagePicker value={s.language} onChange={s.setLanguage} />
        </View>
        <View style={{ padding: space.lg, gap: space.md }}>
          <Text variant="headline">{t('appearance')}</Text>
          <Segmented<Appearance>
            value={s.appearance}
            onChange={s.setAppearance}
            options={[
              { value: 'auto', label: t('appearanceAuto') },
              { value: 'light', label: t('appearanceLight') },
              { value: 'dark', label: t('appearanceDark') },
            ]}
          />
        </View>
        <View style={{ padding: space.lg, gap: space.md }}>
          <Text variant="headline">{t('units')}</Text>
          <Segmented<UnitsPreference>
            value={s.units}
            onChange={s.setUnits}
            options={[
              { value: 'auto', label: t('unitsAuto') },
              { value: 'metric', label: t('unitsMetric') },
              { value: 'us', label: t('unitsUS') },
            ]}
          />
          <Text variant="footnote" color="textSecondary">
            {t(unitsNote, { units: t(`unitsSystem.${system}`) })}
          </Text>
        </View>
        <ListRow
          testID="settings-country"
          title={t('country')}
          subtitle={region ? regionName(region, i18n.language) : t('countryNone')}
          chevron
          onPress={() => router.push('/settings/country')}
        />
        <ListRow
          testID="settings-alerts"
          title={tc('alerts:settings.row')}
          subtitle={alertsOn ? tc('alerts:settings.on') : tc('alerts:settings.off')}
          chevron
          onPress={() => router.push('/settings/alerts')}
        />
        <ListRow
          title={t('wifiOnly')}
          subtitle={t('wifiOnlyBody')}
          trailing={<Switch value={s.wifiOnly} onValueChange={s.setWifiOnly} accessibilityLabel={t('wifiOnly')} />}
        />
      </ListGroup>

      <SectionHeader title={t('storage')} />
      <ListGroup>
        <View style={{ padding: space.lg, gap: space.md }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <Text variant="headline">{t('storageUsed')}</Text>
            <Text variant="headline" tabular>
              {formatBytes(used, undefined, lang)}
            </Text>
          </Row>
          {/* The whole phone: Offgrid, everything else on it, and what's free (the track). It used to fill the phone's
              whole used share under "Used by Offgrid", so its numbers never added up. */}
          <StackedBar
            parts={[
              { value: total ? used / total : 0, color: colors.accent },
              { value: total ? other / total : 0, color: colors.textTertiary },
            ]}
          />
          <Row style={{ flexWrap: 'wrap', columnGap: space.lg, rowGap: space.xs }}>
            <Legend color={colors.accent} label={`Offgrid · ${formatBytes(used, undefined, lang)}`} />
            <Legend color={colors.textTertiary} label={`${t('storageOther')} · ${formatBytes(other, undefined, lang)}`} />
            <Legend color={colors.surfacePressed} label={`${t('storageFreeShort')} · ${formatBytes(free, undefined, lang)}`} />
          </Row>
        </View>
        {countries.map((c) => (
          <ListRow
            key={c.regionId}
            title={c.title}
            subtitle={`${t('countryKind')} · ${formatBytes(c.sizeBytes, undefined, lang)}`}
            leading={<IconBadge icon={Map} hue="maps" size={36} />}
            trailing={trash}
            accessibilityHint={t('deleteHint')}
            onPress={() => deleteCountry(c)}
          />
        ))}
        {[...otherMaps, ...zims, ...models].map((item) => (
          <ListRow
            key={item.id}
            title={item.title}
            subtitle={`${t(`kind.${item.kind}`)} · ${formatBytes(item.sizeBytes, undefined, lang)}`}
            leading={
              <IconBadge
                icon={item.kind === 'map' ? Map : item.kind === 'model' ? MessageSquareText : item.isCourse ? GraduationCap : Database}
                hue={item.kind === 'map' ? 'maps' : item.kind === 'model' ? 'ai' : item.isCourse ? 'education' : 'reference'}
                size={36}
              />
            }
            trailing={trash}
            accessibilityHint={t('deleteHint')}
            onPress={() => deleteItem(item)}
          />
        ))}
      </ListGroup>

      <SectionHeader title={t('advanced')} />
      <ListGroup>
        <View style={{ padding: space.lg, gap: space.sm }}>
          <Text variant="headline">{t('contentLanguages')}</Text>
          <Text variant="footnote" color="textSecondary">
            {t('contentLanguagesBody')}
          </Text>
          <Row style={{ marginTop: space.xs }}>
            {(['es', 'en'] as const).map((l) => (
              <Chip key={l} label={tc(`language.${l}`)} selected={s.contentLanguages.includes(l)} onPress={() => toggleContentLang(l)} />
            ))}
          </Row>
        </View>
        <ListRow
          title={t('clearHistory')}
          leading={<IconBadge icon={Trash2} hue="medicine" size={36} />}
          onPress={() => {
            clearHistory();
            Alert.alert(t('historyCleared'));
          }}
        />
      </ListGroup>

      <SectionHeader title={t('about')} />
      <ListGroup>
        <ListRow title={t('setupAgain')} leading={<IconBadge icon={Wand2} hue="survival" size={36} />} chevron onPress={() => router.push('/onboarding')} />
        <View ref={supportRow} collapsable={false}>
          <ListRow
            testID="settings-support"
            title={t('support.title')}
            leading={<IconBadge icon={LifeBuoy} hue="reference" size={36} />}
            chevron
            onPress={() => router.push('/settings/support')}
          />
        </View>
        <ListRow
          title={t('privacy')}
          leading={<IconBadge icon={ShieldCheck} hue="reference" size={36} />}
          chevron
          onPress={() => WebBrowser.openBrowserAsync(`${PRIVACY_URL}${s.language === 'en' ? '#en' : ''}`)}
        />
        <ListRow
          testID="settings-credits"
          title={t('credits')}
          leading={<IconBadge icon={Scale} hue="reference" size={36} />}
          chevron
          onPress={() => router.push('/settings/credits')}
        />
        <View style={{ padding: space.lg, gap: space.sm }}>
          <Text variant="headline">{t('aboutName')}</Text>
          <Text variant="footnote" color="textSecondary">
            {t('aboutBody')}
          </Text>
          <Text variant="footnote" color="textSecondary">
            {t('aboutPrice')}
          </Text>
          <Text variant="caption" color="textTertiary">
            {t('version', { version: Constants.expoConfig?.version ?? '0.0.0' })}
          </Text>
        </View>
      </ListGroup>
    </Screen>
  );
  return (
    <View ref={frame} collapsable={false} style={{ flex: 1 }} onLayout={refresh}>
      {/* The header is native: it can't go under the dark layer, so it takes the colours it would have there. */}
      <Stack.Screen
        options={
          spot
            ? {
                headerStyle: { backgroundColor: colors.overlaidBg },
                headerTintColor: colors.overlaidText,
                headerTitleStyle: { fontFamily: displayFamily, fontWeight: '600', color: colors.overlaidText },
              }
            : {}
        }
      />
      <View
        style={{ flex: 1 }}
        accessibilityElementsHidden={!!spot}
        importantForAccessibility={spot ? 'no-hide-descendants' : 'auto'}>
        {screen}
      </View>
      {spot ? (
        <SupportHint
          spot={spot}
          onClose={closeHint}
          onOpen={() => {
            closeHint();
            router.push('/settings/support');
          }}
        />
      ) : null}
    </View>
  );
}

/** A swatch and its label under the storage bar. */
function Legend({ color, label }: { color: string; label: string }) {
  return (
    <Row gap={6}>
      <View style={{ width: 8, height: 8, backgroundColor: color }} />
      <Text variant="footnote" color="textSecondary" tabular>
        {label}
      </Text>
    </Row>
  );
}
