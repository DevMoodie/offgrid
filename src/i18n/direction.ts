/**
 * What to do about the layout direction at launch. `reloaded`: an earlier launch already reloaded for it and has not
 * come up right since. One reload per mismatch, so a direction that won't change can't loop; `settled` clears the
 * marker, so a later mismatch gets its own reload.
 */
export function directionStep(wanted: boolean, actual: boolean, reloaded: boolean): 'ok' | 'reload' | 'settled' | 'giveUp' {
  if (wanted === actual) return reloaded ? 'settled' : 'ok';
  return reloaded ? 'giveUp' : 'reload';
}
