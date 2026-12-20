import { Route as RouteIcon } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';

import { Badge, EmptyState, Row, Screen, Text } from '@/components/ui';
import { useGuidance } from '@/features/maps/guidance';
import { RouteSteps } from '@/features/maps/RouteSteps';
import { formatDistance, formatDuration, useMeasurementSystem } from '@/lib/format';
import { space } from '@/theme';

/** The current route's maneuvers, the next one highlighted. */
export default function RouteStepsSheet() {
  const { t } = useTranslation('maps');
  const system = useMeasurementSystem();
  const route = useGuidance((s) => s.route);

  if (!route) {
    return (
      <Screen>
        <EmptyState icon={RouteIcon} hue="maps" title={t('route.noRoute')} />
      </Screen>
    );
  }

  return (
    <Screen contentStyle={{ paddingTop: space.lg, gap: space.md }}>
      <Row gap={space.sm} style={{ paddingHorizontal: space.xs, flexWrap: 'wrap' }}>
        <Text variant="headline" testID="route-summary">
          {t('route.summary', { distance: formatDistance(route.distanceM, undefined, system), time: formatDuration(route.durationS) })}
        </Text>
        {route.hasToll ? <Badge label={t('route.toll')} tone="warning" /> : null}
        {route.hasFerry ? <Badge label={t('route.ferry')} tone="neutral" /> : null}
      </Row>
      <RouteSteps />
    </Screen>
  );
}
