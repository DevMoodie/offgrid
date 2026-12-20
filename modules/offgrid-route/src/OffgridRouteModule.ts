import { requireOptionalNativeModule } from 'expo';

import type { OffgridRouteNativeModule } from './OffgridRoute.types';

const native = requireOptionalNativeModule<OffgridRouteNativeModule>('OffgridRoute');

/** False in Expo Go / web, where the native module isn't compiled in. */
export function isOffgridRouteAvailable(): boolean {
  return native != null;
}

const missing = new Proxy({} as OffgridRouteNativeModule, {
  get() {
    throw new Error('offgrid-route native module is not available in this build');
  },
});

export default (native ?? missing) as OffgridRouteNativeModule;
