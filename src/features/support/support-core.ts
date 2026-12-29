// What Settings › Help and feedback sends: deenod.com's support form, shared by the owner's apps. Its schema is strict
// (an unknown key is refused), so nothing goes but these fields: never the location or anything saved in the app.
// No `@/` imports: unit tests load this file directly.

/** The topics as the inbox knows them, in English whatever the app's language. No "Billing" or "Account": Offgrid has neither. */
export const TOPICS = { problem: 'Bug', idea: 'Feedback' } as const;
export type Topic = keyof typeof TOPICS;

/** The most the inbox takes, in UTF-16 units (what a JS string counts). */
export const MAX_MESSAGE = 4000;
const MAX_ELAPSED = 86_400_000;

// The inbox's own rule (zod's email): one it would refuse is caught here, where it can be explained.
const EMAIL = /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/i;

export function isEmail(text: string): boolean {
  return text.length <= 254 && EMAIL.test(text);
}

type Report = { topic: Topic; message: string; email: string; version: string; platform: string; device: string; elapsedMs: number };

/** `elapsedMs` is how long the pop-up was open: the inbox takes under 2.5 s for a script. */
export function supportBody({ topic, message, email, version, platform, device, elapsedMs }: Report): string {
  const address = email.trim();
  return JSON.stringify({
    form: 'support',
    elapsedMs: Math.min(Math.max(Math.round(elapsedMs), 0), MAX_ELAPSED),
    answers: {
      app: 'offgrid',
      topic: TOPICS[topic],
      message: message.trim().slice(0, MAX_MESSAGE),
      ...(address && { email: address }),
      version: version.slice(0, 64),
      platform: platform.slice(0, 32),
      device: device.slice(0, 150),
    },
  });
}
