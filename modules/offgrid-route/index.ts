// Local Expo module: offline road routing with Valhalla over routing packs on the device.
// App code goes through src/features/maps/routing.ts, not this module directly.
export * from './src/OffgridRoute.types';
export { default as OffgridRoute, isOffgridRouteAvailable } from './src/OffgridRouteModule';
