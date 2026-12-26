import { router } from 'expo-router';
import { Download, RefreshCw, WifiOff } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';

import { Platform, StyleSheet, View } from 'react-native';

import { Button, Card, EmptyState, IconBadge, ListGroup, ListRow, ProgressBar, Row, Screen, Text } from '@/components/ui';
import { DownloadRow } from '@/features/downloads/DownloadRow';
import { groupDownloads } from '@/features/downloads/groups';
import { keepsAwake } from '@/features/downloads/keep-awake';
import { allowMobileData, useActiveDownloads, useDownloads, waitingReason } from '@/features/downloads/manager';
import { usePreparingCountries } from '@/features/maps/countries';
import { PreparingCountries } from '@/features/maps/PreparingCountries';
import { useUpdates } from '@/features/updates/updates';
import { useSettings } from '@/stores/settings';
import { formatBytes } from '@/lib/format';
import { displayFamily, radius, space, useTheme } from '@/theme';

export default function DownloadsScreen() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const downloads = groupDownloads(useActiveDownloads());
  const network = useDownloads((s) => s.network);
  const records = useDownloads((s) => s.records);
  const wifiOnly = useSettings((s) => s.wifiOnly);
  const rows = downloads.map((d) => ({ entry: d, waiting: waitingReason(d.records, network, wifiOnly) }));
  const waitingForWifi = rows.filter((r) => r.entry.status === 'queued' && r.waiting === 'wifi');
  // Downloaded countries still being prepared: the last step of their download.
  const preparing = usePreparingCountries();
  // Newer versions of what is installed: the sheet to update them (one level up the stack).
  const updates = useUpdates().filter((u) => !u.inFlight).length;
  // The overview: everything still on its way, as one figure.
  const pending = downloads.filter((d) => d.status !== 'done' && d.status !== 'failed');
  const written = pending.reduce((s, d) => s + d.bytesWritten, 0);
  const total = pending.reduce((s, d) => s + d.totalBytes, 0);
  return (
    <Screen contentStyle={{ paddingTop: space.lg }}>
      {/* Android form sheets have no native header. */}
      {Platform.OS === 'android' ? (
        <Text variant="title2" style={{ marginBottom: space.lg }}>
          {t('downloads.title')}
        </Text>
      ) : null}
      {waitingForWifi.length > 1 ? (
        <Card style={{ marginBottom: space.lg, gap: space.md }} testID="downloads-waiting-wifi">
          <Row gap={space.sm} align="flex-start">
            <WifiOff size={18} color={colors.textSecondary} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text variant="headline">{t('downloads.waiting.wifi')}</Text>
              <Text variant="footnote" color="textSecondary">
                {t('downloads.wifi.bodyMany', { count: waitingForWifi.length })}
              </Text>
            </View>
          </Row>
          {/* Mobile data for these downloads only: the "Wi-Fi only" setting stays on. */}
          <Button
            testID="downloads-allow-cellular-all"
            title={t('downloads.wifi.useMobileDataAll')}
            size="sm"
            variant="secondary"
            onPress={() => allowMobileData(waitingForWifi.flatMap((r) => r.entry.records.map((x) => x.id)))}
          />
        </Card>
      ) : null}
      {updates ? (
        <ListGroup style={{ marginBottom: space.lg }}>
          <ListRow
            testID="downloads-updates"
            title={t('updates:downloadsRow', { count: updates })}
            leading={<IconBadge icon={RefreshCw} hue="survival" size={36} />}
            chevron
            onPress={() => router.push('/updates')}
          />
        </ListGroup>
      ) : null}
      {downloads.length === 0 && preparing.length === 0 ? (
        <EmptyState icon={Download} hue="survival" title={t('downloads.empty')} body={t('downloads.emptyBody')} />
      ) : downloads.length ? (
        <View style={{ gap: space.sm }}>
          {pending.length && total > 0 ? (
            <View style={[styles.summary, { backgroundColor: colors.panel }]} testID="downloads-summary">
              <Row style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <Text tint={colors.onPanel} style={styles.pct} tabular>
                  {Math.floor((written / total) * 100)}%
                </Text>
                <Text variant="footnote" tint={colors.onPanel} style={{ opacity: 0.75 }} tabular>
                  {formatBytes(written)} / {formatBytes(total)}
                </Text>
              </Row>
              <ProgressBar value={written / total} color={colors.accentOnPanel} trackColor={colors.onPanel + '33'} />
              <Text variant="overline" tint={colors.onPanel} style={{ opacity: 0.75 }}>
                {t('downloads.active', { count: pending.length })}
              </Text>
            </View>
          ) : null}
          {rows.map(({ entry, waiting }) => (
            <DownloadRow key={entry.id} entry={entry} waiting={waiting} />
          ))}
        </View>
      ) : null}
      <PreparingCountries countries={preparing} style={downloads.length ? { marginTop: space.md } : undefined} />
      {keepsAwake(records) ? (
        <Text variant="footnote" color="textSecondary" style={{ marginTop: space.md }} testID="downloads-keep-awake">
          {t('downloads.keepAwake')}
        </Text>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: { borderRadius: radius.xl, borderCurve: 'continuous', padding: space.lg, gap: space.md },
  pct: { fontFamily: displayFamily, fontWeight: '700', fontSize: 44, lineHeight: 48, letterSpacing: -1.6 },
});
