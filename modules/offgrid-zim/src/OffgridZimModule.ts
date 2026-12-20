import { requireOptionalNativeModule } from 'expo';

import type { OffgridZimNativeModule } from './OffgridZim.types';

const native = requireOptionalNativeModule<OffgridZimNativeModule>('OffgridZim');

/** False in Expo Go / web, where the native module isn't compiled in. */
export function isOffgridZimAvailable(): boolean {
  return native != null;
}

const missing = new Proxy({} as OffgridZimNativeModule, {
  get() {
    throw new Error('offgrid-zim native module is not available in this build');
  },
});

export default (native ?? missing) as OffgridZimNativeModule;
