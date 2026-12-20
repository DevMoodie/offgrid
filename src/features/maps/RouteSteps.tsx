// The current route's maneuvers as a list, the next one highlighted: the directions sheet, and beside the map on a
// wide window (from the next one on: what is behind no longer matters there).
import { ListGroup, ListRow, IconBadge } from '@/components/ui';
import { formatDistance, useMeasurementSystem } from '@/lib/format';
import { useTheme } from '@/theme';

import { useGuidance } from './guidance';
import { MANEUVER_ICONS } from './maneuver-icons';
import { maneuverIcon } from './routing-core';

export function RouteSteps({ ahead }: { ahead?: boolean }) {
  const system = useMeasurementSystem();
  const { colors } = useTheme();
  const route = useGuidance((s) => s.route);
  const next = useGuidance((s) => s.progress?.next ?? 0);
  if (!route) return null;
  const from = ahead ? next : 0;
  return (
    <ListGroup>
      {route.maneuvers.slice(from).map((m, i) => (
        <ListRow
          key={`${m.begin}-${from + i}`}
          testID="route-step"
          leading={<IconBadge icon={MANEUVER_ICONS[maneuverIcon(m.type)]} color={from + i === next ? colors.accent : colors.textSecondary} />}
          title={m.instruction}
          titleLines={3}
          subtitle={m.distanceM > 0 ? formatDistance(m.distanceM, undefined, system) : undefined}
        />
      ))}
    </ListGroup>
  );
}
