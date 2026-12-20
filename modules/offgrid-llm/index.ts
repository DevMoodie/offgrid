// JS API of the system-model bridge (Apple Foundation Models, and the on-device dictation check). iOS only: Android has no
// system model in this app. Gemini Nano is reachable only through Google's proprietary
// ML Kit GenAI library, which can't ship inside this GPL-3 APK (next to libkiwix) and sends
// usage data to Google; Android users get the downloadable GGUF models instead.
import OffgridLlm from './src/OffgridLlmModule';
import type { GenerateOptions, RouteDecision, SystemModelInfo } from './src/OffgridLlm.types';

export * from './src/OffgridLlm.types';

export const isNativeModuleLinked = OffgridLlm != null;

export async function getSystemModelStatus(): Promise<SystemModelInfo> {
  if (!OffgridLlm) return { status: 'unsupported', provider: null, detail: 'native module not linked' };
  try {
    return await OffgridLlm.getSystemModelStatus();
  } catch (e) {
    return { status: 'unsupported', provider: null, detail: String((e as Error)?.message ?? e) };
  }
}

/**
 * Streams a generation. `onDelta` receives incremental text; the promise
 * resolves with the full text (partial if cancelled) or rejects on error.
 */
export function generate(requestId: string, options: GenerateOptions, onDelta: (delta: string, reset: boolean) => void): Promise<string> {
  const mod = OffgridLlm;
  if (!mod) return Promise.reject(new Error('System model not available'));
  return new Promise<string>((resolve, reject) => {
    const subs = [
      mod.addListener('onDelta', (e) => {
        if (e.requestId !== requestId) return;
        try {
          onDelta(e.delta, !!e.reset);
        } catch (err) {
          console.warn('[offgrid-llm] onDelta handler failed', err);
        }
      }),
      mod.addListener('onDone', (e) => {
        if (e.requestId !== requestId) return;
        cleanup();
        resolve(e.text);
      }),
      mod.addListener('onError', (e) => {
        if (e.requestId !== requestId) return;
        cleanup();
        reject(Object.assign(new Error(e.message), { code: e.code }));
      }),
    ];
    function cleanup() {
      subs.forEach((s) => s.remove());
    }
    mod.generate(requestId, options).catch((e: unknown) => {
      cleanup();
      reject(e);
    });
  });
}

/** Apple Foundation Models only: whether a message needs a library search or the map (guided generation). */
export async function route(prompt: string, instructions: string): Promise<RouteDecision> {
  if (!OffgridLlm) throw new Error('System model not available');
  const r = await OffgridLlm.route(prompt, instructions);
  const str = (v: unknown) => String(v ?? '');
  return {
    search: !!r.search,
    query: str(r.query),
    map: !!r.map,
    mapAction: str(r.mapAction),
    mapCategory: str(r.mapCategory),
    mapPlace: str(r.mapPlace),
    mapDestination: str(r.mapDestination),
  };
}

/** iOS only: whether dictation in `locale` stays on the device (false where the module isn't linked). */
export function supportsOnDeviceDictation(locale: string): boolean {
  try {
    return OffgridLlm?.supportsOnDeviceDictation(locale) ?? false;
  } catch {
    return false;
  }
}

export function cancel(requestId: string) {
  OffgridLlm?.cancel(requestId);
}
