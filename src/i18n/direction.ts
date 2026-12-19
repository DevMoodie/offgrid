/**
 * What to do about the layout direction at launch. `reloadedFor`: the language an earlier launch reloaded for and that
 * has not come up right since. One reload per language until one settles, so a direction that won't change can't loop;
 * `settled` clears the marker, so a later mismatch gets its own reload.
 */
export function directionStep(wanted: boolean, actual: boolean, reloadedFor: string | null, language: string): 'ok' | 'reload' | 'settled' | 'giveUp' {
  if (wanted === actual) return reloadedFor === null ? 'ok' : 'settled';
  return reloadedFor === language ? 'giveUp' : 'reload';
}
