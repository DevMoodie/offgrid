// The arrow of each kind of maneuver (routing-core's maneuverIcon), for the guidance panel and the directions list.
import {
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  CornerDownLeft,
  CornerDownRight,
  CornerUpLeft,
  CornerUpRight,
  Flag,
  Merge,
  Navigation,
  RotateCw,
  Ship,
  Undo2,
  type LucideIcon,
} from 'lucide-react-native';

import type { ManeuverIcon } from './routing-core';

export const MANEUVER_ICONS: Record<ManeuverIcon, LucideIcon> = {
  start: Navigation,
  arrive: Flag,
  straight: ArrowUp,
  slightRight: ArrowUpRight,
  right: CornerUpRight,
  sharpRight: CornerDownRight,
  slightLeft: ArrowUpLeft,
  left: CornerUpLeft,
  sharpLeft: CornerDownLeft,
  uturn: Undo2,
  roundabout: RotateCw,
  merge: Merge,
  ferry: Ship,
};
