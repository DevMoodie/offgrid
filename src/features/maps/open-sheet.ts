import { router, type Href } from 'expo-router';
import { Platform } from 'react-native';

let waiting: Href | null = null;

/**
 * Opens a page from another tab. On Android a sheet is sized once, as it is created, and a tab still hidden has no
 * height: a map sheet opened along with its tab stayed a sliver at the bottom. There the map opens first and
 * `openWaitingSheet` opens the sheet over it.
 */
export function openFromTab(href: Href) {
  const path = typeof href === 'string' ? href : href.pathname;
  if (Platform.OS !== 'android' || !path.startsWith('/maps/')) {
    router.push(href, { withAnchor: true });
    return;
  }
  waiting = href;
  router.navigate('/maps');
}

/** The map calls this once its tab is in front and it has a size. */
export function openWaitingSheet() {
  const href = waiting;
  if (!href) return;
  waiting = null;
  // The next frame: by then the native view has the size too.
  requestAnimationFrame(() => router.push(href));
}
