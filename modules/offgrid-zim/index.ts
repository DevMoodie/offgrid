// Local Expo module: libkiwix/libzim bridge + ZimWebView.
// App code should go through src/features/library/zim.ts, not import this directly
// (except the reader, which renders <ZimWebView />).
export * from './src/OffgridZim.types';
export { default as OffgridZim, isOffgridZimAvailable } from './src/OffgridZimModule';
export { ZimWebView } from './src/ZimWebView';
