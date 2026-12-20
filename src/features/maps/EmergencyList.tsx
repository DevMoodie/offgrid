import * as Location from '@/lib/location';
import * as Network from 'expo-network';
import { router } from 'expo-router';
import { Navigation, Phone, RefreshCw, Share2 } from 'lucide-react-native';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, ScrollView, View } from 'react-native';

import { Button, Card, Chip, IconBadge, IconButton, ListGroup, ListRow, Row, Screen, SectionHeader, Text } from '@/components/ui';
import { callPhones } from './call';
import {
  emergencySyncInfo,
  hasEmergencyPoints,
  nearestEmergencyPlaces,
  noteHere,
  syncEmergencyPoints,
  tilePointCounts,
  useEmergencyNumber,
  usePoiSync,
  type EmergencyPlace,
} from './emergency';
import { EMERGENCY_CATEGORIES, policeForce, type EmergencyCategory } from './emergency-core';
import { formatLatLon, formatUtm, toUtm, type LatLon } from './geo';
import { startGuidance } from './guidance';
import { usePlaceIndex } from './places';
import { getRegion, regionName } from './regions';
import { CATEGORY_COLORS, CATEGORY_ICONS, distanceWithDirection, kindIcon, kindLabel } from './labels';
import { shareLocation } from './share-location';
import { showPlace, useMapUi } from './store';
import { useMapItems } from './useMapSources';
import { formatDistance, formatRelativeDate, useMeasurementSystem } from '@/lib/format';
import { space, useTheme } from '@/theme';

type Here = LatLon & { accuracy: number | null; fromMap: boolean };

/**
 * The nearest emergency places by category. The whole content of the emergency sheet (with the call and the maps the
 * points come from) or, `beside` the map on a wide window, only what helps to look around. There it never asks for the
 * location (the map does, in context): `located` says when it may read it.
 */
export function EmergencyList({ beside, located = true }: { beside?: boolean; located?: boolean }) {
  const { t, i18n } = useTranslation('maps');
  const system = useMeasurementSystem();
  const { colors } = useTheme();
  const { regions } = useMapItems();
  const syncStates = usePoiSync((s) => s.states);
  // Either changes when points are stored: an Overpass fetch or a map's tiles being indexed.
  const syncVersion = usePoiSync((s) => s.version) + usePlaceIndex((s) => s.version) * 1000;
  const [category, setCategory] = useState<EmergencyCategory>('health');
  const selectedId = useMapUi((s) => s.selected?.osmId);
  const [fix, setFix] = useState<Here | null>(null);
  // No location: from the map's center, wherever it is now. Beside the map, also while the GPS looks for it (up to 30 s).
  const [lost, setLost] = useState(false);
  const viewed = useMapUi((s) => ((lost || beside) && !fix ? s.viewport?.center : undefined));
  const [center, setCenter] = useState(viewed);
  // The map flies to a place picked here: the list keeps its order meanwhile.
  if (center !== viewed && (!center || !selectedId)) setCenter(viewed);
  const here = useMemo(() => fix ?? (center ? { lon: center[0], lat: center[1], accuracy: null, fromMap: true } : null), [fix, center]);
  const [locating, setLocating] = useState(true);
  const emergency = useEmergencyNumber();
  const { number } = emergency;
  const numberCountry = emergency.country ? getRegion(emergency.country) : undefined;

  useEffect(() => {
    if (!located) return;
    let alive = true;
    (async () => {
      try {
        let perm = await Location.getForegroundPermissionsAsync();
        if (!perm.granted && perm.canAskAgain && !beside) perm = await Location.requestForegroundPermissionsAsync();
        if (!perm.granted) throw new Error('denied');
        const last = await Location.getLastKnownPositionAsync({ maxAge: 5 * 60_000 });
        if (last && alive) {
          setFix({ lat: last.coords.latitude, lon: last.coords.longitude, accuracy: last.coords.accuracy, fromMap: false });
          noteHere(last.coords.latitude, last.coords.longitude);
        }
        const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
        noteHere(pos.coords.latitude, pos.coords.longitude);
        if (alive) setFix({ lat: pos.coords.latitude, lon: pos.coords.longitude, accuracy: pos.coords.accuracy, fromMap: false });
      } catch {
        if (alive) setLost(true);
      } finally {
        if (alive) setLocating(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [beside, located]);

  const info = useMemo(
    () => emergencySyncInfo(),
    // syncVersion: re-read after a fetch finishes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [syncVersion, regions],
  );
  const fromTiles = useMemo(
    () => tilePointCounts(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [syncVersion, regions],
  );
  // Points from Overpass or, as a fallback, from the maps' own tiles.
  const hasData = useMemo(
    () => hasEmergencyPoints(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [syncVersion, regions],
  );
  const places = useMemo(
    () => (here && hasData ? nearestEmergencyPlaces(category, here, 40) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [here?.lat, here?.lon, category, hasData, syncVersion],
  );

  const fetchRegion = async (id: string) => {
    const item = regions.find((r) => r.id === id);
    if (!item) return;
    const net = await Network.getNetworkStateAsync().catch(() => null);
    if (net && net.isInternetReachable === false) {
      Alert.alert(t('emergency.offline'));
      return;
    }
    syncEmergencyPoints(item);
  };

  const share = () => {
    if (!here || here.fromMap) return;
    shareLocation({ lat: here.lat, lon: here.lon, accuracy: here.accuracy, at: Date.now() });
  };

  const open = (p: EmergencyPlace) => {
    showPlace({ name: p.name ?? kindLabel(t, p.kind), lat: p.lat, lon: p.lon, kind: p.kind, layer: 'poi', osmId: p.osmId });
    if (!beside) router.back();
  };

  const guide = async (p: EmergencyPlace) => {
    // Location denied: startGuidance says so and offers Settings; the sheet stays.
    if (await startGuidance({ name: p.name ?? kindLabel(t, p.kind), lat: p.lat, lon: p.lon })) {
      useMapUi.getState().select(null);
      if (!beside) router.back();
    }
  };

  const subtitle = (p: EmergencyPlace) => {
    const force = p.kind === 'police' ? policeForce(p.operator ?? p.name) : null;
    const parts = [
      force ? t(`police.${force}`) : kindLabel(t, p.kind),
      p.emergency === 1 ? t('place.emergencyYes') : null,
      !force && p.operator && p.operator !== p.name ? p.operator : null,
    ].filter(Boolean);
    const distance = here && p.distance !== null ? distanceWithDirection(t, here, p, p.distance, system) : null;
    return distance ? `${parts.join(' · ')}\n${distance}` : parts.join(' · ');
  };

  const utm = here ? toUtm(here.lat, here.lon) : null;

  // Maps whose points neither came with them nor were fetched yet: fetched on their own
  // after the download; a failure shows a retry in the list below.
  const pending = regions.filter((r) => !info[r.id] && !r.meta.bundledPoints);
  const syncing = pending.some((r) => syncStates[r.id]?.status === 'running');
  // Opening the sheet online retries them (a first fetch that failed, a map seeded offline).
  useEffect(() => {
    if (!pending.length) return;
    Network.getNetworkStateAsync()
      .then((net) => {
        if (net.isInternetReachable === false) return;
        for (const r of pending) if (!usePoiSync.getState().states[r.id]) syncEmergencyPoints(r);
      })
      .catch(() => {});
    // Once per opening, for the maps pending then.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const position = (
    <Card style={{ gap: space.xs }}>
      <Text variant="overline" color="textSecondary">
        {t('emergency.myPosition')}
      </Text>
      {here && !here.fromMap ? (
        <>
          <Text variant="headline" tabular selectable testID="emergency-position">
            {formatLatLon(here.lat, here.lon)}
          </Text>
          <Text variant="footnote" color="textSecondary" tabular selectable>
            {utm ? `UTM ${formatUtm(utm)}` : ''}
            {here.accuracy ? `${utm ? '  ·  ' : ''}± ${formatDistance(here.accuracy, 1, system)}` : ''}
          </Text>
        </>
      ) : (
        <Text variant="callout" color="textSecondary">
          {locating ? t('emergency.locating') : t('emergency.fromMapCenter')}
        </Text>
      )}
    </Card>
  );

  // No map yet: the map itself offers the country's (and the points come with it).
  if (beside && !regions.length) return <View style={{ padding: space.gutter }}>{position}</View>;

  return (
    <Screen contentStyle={{ paddingTop: beside ? 0 : space.lg, gap: space.md }} contentInsetAdjustmentBehavior={beside ? 'never' : 'automatic'}>
      {beside ? null : (
        <>
          <Row gap={space.sm}>
            <Button
              testID="emergency-call"
              title={
                emergency.for === 'ambulance'
                  ? t('emergency.callAmbulance', { number })
                  : emergency.for === 'police'
                    ? t('emergency.callPolice', { number })
                    : t('emergency.call', { number })
              }
              icon={Phone}
              variant="danger"
              size="lg"
              style={{ flex: 1 }}
              onPress={() => callPhones(number)}
            />
            <IconButton
              testID="emergency-share"
              icon={Share2}
              size={54}
              accessibilityLabel={t('emergency.share')}
              disabled={!here || here.fromMap}
              onPress={share}
            />
          </Row>
          {numberCountry ? (
            <Text testID="emergency-number-country" variant="footnote" color="textSecondary">
              {emergency.for === 'ambulance'
                ? t('emergency.numberInAmbulance', { country: regionName(numberCountry, i18n.language) })
                : emergency.for === 'police'
                  ? t('emergency.numberInPolice', { country: regionName(numberCountry, i18n.language) })
                  : t('emergency.numberIn', { country: regionName(numberCountry, i18n.language) })}
            </Text>
          ) : null}
        </>
      )}
      {beside ? null : position}

      {hasData ? (
        <>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: space.sm }}
            style={{ marginHorizontal: -space.gutter }}>
            <View style={{ width: space.gutter - space.sm }} />
            {EMERGENCY_CATEGORIES.map((c) => (
              <Chip
                key={c}
                testID={`emergency-cat-${c}`}
                label={t(`emergency.category.${c}`)}
                icon={CATEGORY_ICONS[c]}
                selected={c === category}
                onPress={() => setCategory(c)}
              />
            ))}
            <View style={{ width: space.gutter - space.sm }} />
          </ScrollView>
          {here?.fromMap ? (
            <Text variant="footnote" color="textSecondary">
              {t('emergency.fromMapCenter')}
            </Text>
          ) : null}
          {places.length ? (
            <ListGroup>
              {places.map((p) => (
                <ListRow
                  key={p.osmId}
                  testID="emergency-place"
                  style={p.osmId === selectedId ? { backgroundColor: colors.accentSoft } : undefined}
                  leading={<IconBadge icon={kindIcon(p.kind, 'poi')} color={CATEGORY_COLORS[p.category]} />}
                  title={p.name ?? kindLabel(t, p.kind)}
                  subtitle={subtitle(p)}
                  onPress={() => open(p)}
                  trailingAction={
                    <IconButton
                      testID="emergency-guide"
                      icon={Navigation}
                      size={36}
                      color={colors.accent}
                      accessibilityLabel={t('place.takeMeThere')}
                      onPress={() => guide(p)}
                    />
                  }
                />
              ))}
            </ListGroup>
          ) : (
            <Text variant="callout" color="textSecondary" align="center" style={{ marginVertical: space.xl }}>
              {here ? t('emergency.empty') : t('emergency.locating')}
            </Text>
          )}
        </>
      ) : (
        <Card style={{ gap: space.md }}>
          <Text variant="title3">{regions.length ? t('emergency.preparingTitle') : t('emergency.noDataTitle')}</Text>
          <Text variant="callout" color="textSecondary">
            {regions.length ? (syncing ? t('emergency.preparingBody') : t('emergency.noDataBody')) : t('emergency.noRegions')}
          </Text>
          {!regions.length ? <Button testID="emergency-pick-region" title={t('emergency.pickRegion')} variant="secondary" onPress={() => router.navigate('/maps/pick')} /> : null}
        </Card>
      )}

      {beside ? position : null}

      {regions.length && !beside ? (
        <>
          <SectionHeader title={t('emergency.regions')} />
          <ListGroup>
            {regions.map((r) => {
              const state = syncStates[r.id];
              const done = info[r.id];
              const status =
                state?.status === 'running'
                  ? t('emergency.fetching', { name: r.title, done: state.done, total: state.total })
                  : state?.status === 'failed'
                    ? t('emergency.failed', { name: r.title, error: state.error })
                    : done
                      ? t('emergency.regionInfo', { count: done.count, date: formatRelativeDate(done.at) })
                      : r.meta.bundledPoints
                        ? t('emergency.bundled')
                      : fromTiles[r.id]
                        ? t('emergency.regionFromTiles', { count: fromTiles[r.id] })
                        : t('emergency.noDataTitle');
              return (
                <ListRow
                  key={r.id}
                  testID="emergency-region"
                  title={r.title}
                  subtitle={status}
                  trailingAction={
                    state?.status === 'running' || (r.meta.bundledPoints && !done) ? undefined : (
                      <IconButton
                        testID="emergency-fetch"
                        icon={RefreshCw}
                        size={36}
                        variant="plain"
                        accessibilityLabel={done ? t('emergency.refresh') : t('emergency.fetch', { name: r.title })}
                        onPress={() => fetchRegion(r.id)}
                      />
                    )
                  }
                />
              );
            })}
          </ListGroup>
        </>
      ) : null}

      <Text variant="caption" color="textTertiary" style={{ marginTop: space.md }}>
        {t('emergency.source', { number })}
      </Text>
    </Screen>
  );
}
