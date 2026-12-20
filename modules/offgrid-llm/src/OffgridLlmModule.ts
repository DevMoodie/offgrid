import { NativeModule, requireOptionalNativeModule } from 'expo-modules-core';

import type { GenerateOptions, OffgridLlmEvents, RouteDecision, SystemModelInfo } from './OffgridLlm.types';

declare class OffgridLlmNative extends NativeModule<OffgridLlmEvents> {
  getSystemModelStatus(): Promise<SystemModelInfo>;
  /** Resolves with the full text once generation ends (also emits onDelta/onDone/onError). */
  generate(requestId: string, options: GenerateOptions): Promise<string>;
  cancel(requestId: string): void;
  /** Asks the model, with guided generation, whether a message needs a library search. */
  route(prompt: string, instructions: string): Promise<RouteDecision>;
  /** Whether the speech recognizer for `locale` works without the network. */
  supportsOnDeviceDictation(locale: string): boolean;
}

/**
 * Null when the native module is not linked: always on Android (the module is iOS-only,
 * see index.ts), on web and on an old dev client.
 */
export default requireOptionalNativeModule<OffgridLlmNative>('OffgridLlm');
