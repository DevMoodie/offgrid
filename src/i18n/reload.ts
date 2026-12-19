import { reloadAppAsync } from 'expo';

/**
 * Reloads once the screen has settled. React Native can close the app when a reload lands while something is still
 * being drawn (an update of the old instance runs after it is gone), so callers stop drawing first.
 * ponytail: a fixed wait, longer than a button's press animation; wait on real idleness if it ever proves short.
 */
export function reloadWhenIdle(reason: string) {
  setTimeout(() => void reloadAppAsync(reason), 400);
}
