import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { directionStep } from './direction.ts';

/** Launches until the app stops reloading; `applies`: whether a reload brings the wanted direction. */
function launches(applies: boolean, marker: { set: boolean }) {
  let actual = false;
  for (let n = 1; n <= 10; n++) {
    const step = directionStep(true, actual, marker.set);
    if (step === 'settled') marker.set = false;
    if (step !== 'reload') return n;
    marker.set = true;
    if (applies) actual = true;
  }
  return Infinity;
}

test('a wrong direction reloads once, every time it happens', () => {
  const marker = { set: false };
  assert.equal(launches(true, marker), 2);
  assert.equal(marker.set, false);
  assert.equal(launches(true, marker), 2);
});

test('a direction that never changes does not loop', () => {
  const marker = { set: false };
  assert.equal(launches(false, marker), 2);
  assert.equal(launches(false, marker), 1);
});

test('i18n never reloads while the app is still loading', () => {
  // Reloading at import time closed the app: only a mounted component may (app/_layout.tsx).
  assert.doesNotMatch(readFileSync(new URL('./index.ts', import.meta.url), 'utf8'), /reloadAppAsync/);
});
