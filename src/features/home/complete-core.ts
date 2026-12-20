// Where Home's "Complete" button leads. Pure, tested.

type Item = { key: string; done: boolean; progress: number | null };

/**
 * The setup wizard while something can be downloaded; what only the person can fill in (the family plan, the emergency
 * bag) has its own screens, and the wizard can't finish it. Null: nothing to complete now (a download already running
 * completes itself, and offline there is nothing to download).
 */
export function completeHref(items: Item[], online: boolean): '/onboarding' | '/prepare' | '/prepare/plan' | '/prepare/kit' | null {
  const missing = items.filter((i) => !i.done && i.progress === null).map((i) => i.key);
  const plan = missing.includes('plan');
  const kit = missing.includes('kit');
  if (online && missing.some((key) => key !== 'plan' && key !== 'kit')) return '/onboarding';
  return plan && kit ? '/prepare' : plan ? '/prepare/plan' : kit ? '/prepare/kit' : null;
}
