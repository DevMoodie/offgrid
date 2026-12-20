// Home as a bento board: a map preview, the emergency number as the one blaze tile, shortcuts, how prepared you
// are, and the assistant one tap away. Data and testIDs are the ones the old list layout used.
import * as Network from 'expo-network';
import { router, type Href } from 'expo-router';
import {
  AlertTriangle,
  ArrowUp,
  Backpack,
  BookOpen,
  Check,
  Download,
  HeartPulse,
  Map,
  MessageSquareText,
  Phone,
  RefreshCw,
  Settings,
  Siren,
  Stethoscope,
  Tent,
  Users,
  type LucideIcon,
} from 'lucide-react-native';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

import {
  Button,
  Card,
  ChevronForward,
  IconBadge,
  IconButton,
  ListGroup,
  ListRow,
  PressableScale,
  ProgressBar,
  ProgressRing,
  Row,
  Screen,
  SectionHeader,
  Text,
} from '@/components/ui';
import { searchIndexBytes } from '@/db';
import { AlertsHomeCard } from '@/features/alerts/components';
import { useItems } from '@/features/content/items';
import { groupDownloads } from '@/features/downloads/groups';
import { useActiveDownloads } from '@/features/downloads/manager';
import { ContinueCarousel } from '@/features/home/ContinueCarousel';
import { completeHref } from '@/features/home/complete-core';
import { useReadiness, type ReadinessKey } from '@/features/home/readiness';
import { callPhones } from '@/features/maps/call';
import { usePreparingCountries } from '@/features/maps/countries';
import { useEmergencyNumber } from '@/features/maps/emergency';
import { useUpdates } from '@/features/updates/updates';
import { formatBytes } from '@/lib/format';
import { HEALTH_FEATURES } from '@/lib/health';
import { freeBytes } from '@/lib/storage';
import { displayFamily, radius, space, useTheme, type Hue } from '@/theme';

const READY_ICONS: Record<ReadinessKey, { icon: LucideIcon; hue: Hue }> = {
  map: { icon: Map, hue: 'maps' },
  guides: HEALTH_FEATURES ? { icon: Stethoscope, hue: 'medicine' } : { icon: Tent, hue: 'survival' },
  wikipedia: { icon: BookOpen, hue: 'reference' },
  assistant: { icon: MessageSquareText, hue: 'ai' },
  plan: { icon: Users, hue: 'survival' },
  kit: { icon: Backpack, hue: 'survival' },
};

/** "2 descargas activas · 1 en cola": queued downloads are not counted as active. */
function downloadsLabel(downloads: { status: string }[], tc: (k: string, options?: Record<string, unknown>) => string) {
  const queued = downloads.filter((d) => d.status === 'queued').length;
  const active = downloads.length - queued;
  return [active ? tc('downloads.active', { count: active }) : '', queued ? tc('downloads.queuedCount', { count: queued }) : '']
    .filter(Boolean)
    .join(' · ');
}

/** One bento tile: a rounded block that opens something. */
function Tile({
  children,
  onPress,
  testID,
  accessibilityLabel,
  background,
  style,
}: {
  children: ReactNode;
  onPress: () => void;
  testID: string;
  accessibilityLabel: string;
  background: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <PressableScale
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={[styles.tile, { backgroundColor: background }, style]}>
      {children}
    </PressableScale>
  );
}

/** A small tile: icon on top, a two-line title at the bottom. */
function SmallTile({ icon: Icon, title, onPress, testID }: { icon: LucideIcon; title: string; onPress: () => void; testID: string }) {
  const { colors } = useTheme();
  return (
    <Tile testID={testID} accessibilityLabel={title} onPress={onPress} background={colors.surface} style={styles.small}>
      <Icon size={22} color={colors.text} strokeWidth={1.9} />
      <Text variant="footnote" weight="600" numberOfLines={2}>
        {title}
      </Text>
    </Tile>
  );
}

/** The map tile: a drawn preview (contours, a road, you) with what the map covers and an Open map pill. */
function MapTile({ title, detail }: { title: string; detail: string }) {
  const { t } = useTranslation('home');
  const { colors } = useTheme();
  return (
    <Tile
      testID="home-map"
      accessibilityLabel={`${t('tiles.openMap')}. ${title}`}
      onPress={() => router.navigate('/maps')}
      background={colors.mapBg}
      style={styles.map}>
      <Svg width="100%" height="100%" viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" style={StyleSheet.absoluteFill} pointerEvents="none">
        {MAP_LINES.map((d) => (
          <Path key={d} d={d} fill="none" stroke={colors.outline} strokeWidth={1.2} />
        ))}
        <Path d="M-10 118 C80 96 140 128 220 92 S330 60 380 70" fill="none" stroke={colors.paper} strokeWidth={7} strokeLinecap="round" />
        <Circle cx={212} cy={95} r={11} fill={colors.location} fillOpacity={0.18} />
        <Circle cx={212} cy={95} r={6} fill={colors.location} stroke={colors.paper} strokeWidth={2.5} />
      </Svg>
      <View style={{ gap: 2, maxWidth: '72%' }}>
        <Text variant="headline" numberOfLines={1}>
          {title}
        </Text>
        <Text variant="caption" color="textSecondary" numberOfLines={2}>
          {detail}
        </Text>
      </View>
      <View style={[styles.mapPill, { backgroundColor: colors.ink }]}>
        <Text variant="caption" weight="600" tint={colors.onInk}>
          {t('tiles.openMap')}
        </Text>
        <ChevronForward size={14} color={colors.onInk} />
      </View>
    </Tile>
  );
}

/** Contour lines and a river behind the map tile. */
const MAP_LINES = [
  'M-10 40 C60 20 120 60 200 30 S320 0 380 20',
  'M-10 62 C70 44 130 80 210 52 S320 26 380 44',
  'M120 -10 C140 40 100 80 130 160',
  'M300 -10 C280 50 330 90 300 160',
];

export default function HomeScreen() {
  const { t, i18n } = useTranslation('home');
  const { t: tc } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const all = useItems();
  // A country's files count as one download.
  const downloads = groupDownloads(useActiveDownloads()).filter((d) => d.status !== 'done' && d.status !== 'failed');
  // A downloaded country is still being prepared (search, emergency points): the end of its download.
  const preparing = usePreparingCountries();
  const net = Network.useNetworkState();
  const online = net.isInternetReachable ?? net.isConnected ?? true;
  const { items, done } = useReadiness();
  // Old data with a newer version (or a routing pack this app can't read): worth a card while online.
  const urgent = useUpdates().filter((u) => u.urgent && !u.inFlight);
  const emergency = useEmergencyNumber();
  const { number } = emergency;

  // Same total as Settings: the map search index counts too.
  const used = all.reduce((sum, i) => sum + i.sizeBytes, 0) + searchIndexBytes();
  const complete = completeHref(items, online);
  const mapItem = items.find((i) => i.key === 'map');
  const callLabel =
    emergency.for === 'ambulance' ? t('crisis.callLabelAmbulance') : emergency.for === 'police' ? t('crisis.callLabelPolice') : t('crisis.callLabel');
  const callA11y =
    emergency.for === 'ambulance'
      ? t('crisis.callAmbulance', { number })
      : emergency.for === 'police'
        ? t('crisis.callPolice', { number })
        : t('crisis.call', { number });

  return (
    <Screen contentStyle={{ paddingTop: insets.top + space.lg }} contentInsetAdjustmentBehavior="never">
      <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flex: 1, gap: space.sm }}>
          <Text variant="display" accessibilityLabel={tc('appName')}>
            offgrid<Text variant="display" color="accent">.</Text>
          </Text>
          <Row gap={6}>
            <View style={[styles.netMark, { backgroundColor: online ? colors.textSecondary : colors.success }]} />
            <Text variant="overline" color="textSecondary" testID="home-network" style={{ flexShrink: 1 }}>
              {online ? t('network.online') : t('network.offline')}
            </Text>
          </Row>
        </View>
        <Row gap={space.sm}>
          <IconButton testID="open-downloads" icon={Download} accessibilityLabel={tc('downloads.title')} onPress={() => router.push('/downloads')} />
          <IconButton testID="open-settings" icon={Settings} accessibilityLabel={tc('settings:title')} onPress={() => router.push('/settings')} />
        </Row>
      </Row>

      <AlertsHomeCard style={{ marginTop: space.xl }} />

      {downloads.length > 0 || preparing.length > 0 ? (
        <Card style={{ marginTop: space.md }} onPress={() => router.push('/downloads')} testID="home-downloads">
          <Row gap={space.md}>
            <IconBadge icon={Download} hue="survival" />
            <View style={{ flex: 1, gap: 6 }}>
              <Text variant="headline">
                {downloads.length ? downloadsLabel(downloads, tc) : tc('downloads.preparingTitle', { name: preparing.map((c) => c.title).join(', ') })}
              </Text>
              <ProgressBar
                value={
                  downloads.length
                    ? downloads.reduce((s, d) => s + d.bytesWritten, 0) / Math.max(1, downloads.reduce((s, d) => s + d.totalBytes, 0))
                    : (preparing[0]?.preparing ?? 0)
                }
              />
              <Text variant="caption" color="textSecondary">
                {t('downloadsHint')}
              </Text>
            </View>
          </Row>
        </Card>
      ) : null}

      {urgent.length && online ? (
        <Card style={{ marginTop: space.md }} onPress={() => router.push('/updates')} testID="home-updates">
          <Row gap={space.md} align="flex-start">
            <IconBadge icon={RefreshCw} hue="survival" />
            <View style={{ flex: 1, gap: 2 }}>
              <Text variant="headline">{tc('updates:homeTitle', { count: urgent.length })}</Text>
              <Text variant="footnote" color="textSecondary">
                {tc('updates:homeBody')}
              </Text>
            </View>
            <ChevronForward size={18} color={colors.textTertiary} />
          </Row>
        </Card>
      ) : null}

      <View style={styles.board}>
        <MapTile title={mapItem?.title ?? t('ready.mapAny')} detail={mapItem?.detail ?? ''} />

        <View style={styles.row}>
          <Tile testID="home-call" accessibilityLabel={callA11y} onPress={() => callPhones(number)} background={colors.accent} style={styles.call}>
            <Text variant="overline" tint={colors.onAccent} style={{ opacity: 0.85 }} numberOfLines={2}>
              {callLabel}
            </Text>
            <View style={{ gap: space.sm }}>
              <Text tint={colors.onAccent} style={styles.callNumber} numberOfLines={1} adjustsFontSizeToFit>
                {number}
              </Text>
              <Row gap={6}>
                <Phone size={16} color={colors.onAccent} strokeWidth={2.2} />
                <Text variant="headline" color="onAccent">
                  {t('crisis.callPill')}
                </Text>
              </Row>
            </View>
          </Tile>
          <View style={styles.stack}>
            <SmallTile testID="home-emergency" icon={Siren} title={t('crisis.nearby')} onPress={() => router.navigate('/maps/emergency')} />
            {HEALTH_FEATURES ? (
              <SmallTile testID="home-first-aid" icon={HeartPulse} title={t('crisis.firstAid')} onPress={() => router.push('/guide')} />
            ) : (
              <SmallTile testID="home-guides" icon={Tent} title={t('crisis.guides')} onPress={() => router.push('/guide')} />
            )}
          </View>
        </View>

        <View style={styles.row}>
          <Card style={styles.ready} testID="home-readiness">
            <Row gap={space.md}>
              <ProgressRing value={done / items.length} size={56} stroke={6} color={colors.success}>
                <Text weight="700" tabular accessibilityLabel={t('ready.count', { done, total: items.length })}>
                  {done}/{items.length}
                </Text>
              </ProgressRing>
              <Text variant="overline" color="textSecondary" numberOfLines={2} style={{ flex: 1 }}>
                {t('ready.label')}
              </Text>
            </Row>
            {complete ? (
              <Button testID="home-complete" title={t('ready.complete')} size="sm" onPress={() => router.push(complete)} />
            ) : (
              <Text variant="caption" color="textSecondary" numberOfLines={2}>
                {done === items.length ? t('ready.allDone') : online ? t('ready.hintOnline') : t('ready.hintOffline')}
              </Text>
            )}
          </Card>
          <View style={styles.stack}>
            <SmallTile testID="home-plan" icon={Users} title={t('crisis.plan')} onPress={() => router.push('/prepare/plan')} />
          </View>
        </View>

        <Tile
          testID="home-ask"
          accessibilityLabel={t('tiles.ask')}
          onPress={() => router.navigate('/assistant')}
          background={colors.surfaceAlt}
          style={[styles.ask, { borderColor: colors.outline }]}>
          <MessageSquareText size={20} color={colors.textSecondary} strokeWidth={1.9} />
          <Text variant="callout" color="textSecondary" style={{ flex: 1 }} numberOfLines={1}>
            {t('tiles.ask')}
          </Text>
          <View style={[styles.askGo, { backgroundColor: colors.ink }]}>
            <ArrowUp size={18} color={colors.onInk} strokeWidth={2.4} />
          </View>
        </Tile>
      </View>

      <SectionHeader title={t('ready.title')} />
      <ListGroup>
        {items.map((i) => {
          const meta = READY_ICONS[i.key];
          return (
            <ListRow
              key={i.key}
              testID={`ready-${i.key}`}
              leading={<IconBadge icon={meta.icon} hue={meta.hue} size={36} />}
              title={i.title}
              subtitle={i.detail}
              trailing={
                i.progress !== null ? (
                  <ProgressBar value={i.progress} style={{ width: 48 }} />
                ) : i.warning ? (
                  <AlertTriangle size={18} color={colors.warning} />
                ) : i.done ? (
                  <View style={[styles.check, { backgroundColor: colors.success }]}>
                    <Check size={13} color={colors.onInk} strokeWidth={3} />
                  </View>
                ) : (
                  <ChevronForward size={18} color={colors.textTertiary} />
                )
              }
              onPress={() => router.push(i.href as Href)}
            />
          );
        })}
      </ListGroup>

      <ContinueCarousel />

      <Text variant="caption" color="textTertiary" align="center" style={{ marginTop: space.xl }} tabular>
        {t('storageLine', { used: formatBytes(used, undefined, i18n.language), free: formatBytes(freeBytes(), undefined, i18n.language) })}
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  netMark: { width: 7, height: 7, borderRadius: 4 },
  board: { gap: space.sm, marginTop: space.lg },
  row: { flexDirection: 'row', gap: space.sm },
  stack: { flex: 1, gap: space.sm },
  tile: { borderRadius: radius.xl, padding: space.lg, overflow: 'hidden' },
  small: { flex: 1, minHeight: 84, justifyContent: 'space-between', gap: space.sm },
  map: { minHeight: 150, justifyContent: 'space-between', gap: space.sm },
  mapPill: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 2, height: 30, paddingHorizontal: space.md, borderRadius: radius.pill },
  call: { flex: 1, minHeight: 176, justifyContent: 'space-between' },
  callNumber: { fontFamily: displayFamily, fontWeight: '700', fontSize: 56, lineHeight: 60, letterSpacing: -2.2 },
  ready: { flex: 1, gap: space.md, justifyContent: 'space-between', borderRadius: radius.xl },
  ask: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.sm, paddingRight: space.sm, borderWidth: StyleSheet.hairlineWidth, borderRadius: radius.pill },
  askGo: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  check: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
});
