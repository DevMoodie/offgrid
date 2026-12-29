// Posts a message from Settings › Help and feedback. Nothing is queued: it goes now or the caller says it didn't.
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

import { supportBody, type Topic } from './support-core';

// E2E builds point it at a path the local stand-in doesn't serve (scripts/e2e.sh), so a test never writes to the real inbox.
const INBOX = process.env.EXPO_PUBLIC_SUPPORT_URL || 'https://deenod.com/api/feedback';
const TIMEOUT_MS = 20_000;

export async function sendSupport(message: { topic: Topic; message: string; email: string; elapsedMs: number }): Promise<void> {
  const platform = Platform.OS === 'ios' ? 'iOS' : 'Android';
  // Never Device.deviceName: it is the name the person gave the phone, often their own.
  const model = [Device.manufacturer, Device.modelName].filter(Boolean).join(' ');
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(INBOX, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: supportBody({ ...message, version: Constants.expoConfig?.version ?? '', platform, device: `${model}, ${platform} ${Device.osVersion ?? ''}`.trim() }),
      signal: ctrl.signal,
    });
    if (res.status !== 200) throw new Error(`Support inbox: ${res.status}`);
  } finally {
    clearTimeout(timer);
  }
}
