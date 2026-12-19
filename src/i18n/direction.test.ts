import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { directionStep } from './direction.ts';

/** Launches in a right-to-left language until the app stops reloading; `applies`: whether a reload turns it around. */
function launches(applies: boolean, marker: { value: string | null }) {
  let actual = false;
  for (let n = 1; n <= 10; n++) {
    const step = directionStep(true, actual, marker.value, 'ar');
    if (step === 'settled') marker.value = null;
    if (step !== 'reload') return n;
    marker.value = 'ar';
    if (applies) actual = true;
  }
  return Infinity;
}

test('a wrong direction reloads once, every time it happens', () => {
  const marker = { value: null };
  assert.equal(launches(true, marker), 2);
  assert.equal(marker.value, null);
  assert.equal(launches(true, marker), 2);
});

test('a direction that never changes does not loop', () => {
  const marker = { value: null };
  assert.equal(launches(false, marker), 2);
  assert.equal(launches(false, marker), 1);
});

test('a marker left by another language does not block the reload', () => {
  assert.equal(directionStep(true, false, 'en', 'ar'), 'reload');
});

test('i18n never reloads while the app is still loading', () => {
  // Reloading at import time closed the app: only a mounted component may (app/_layout.tsx).
  assert.doesNotMatch(readFileSync(new URL('./index.ts', import.meta.url), 'utf8'), /reloadAppAsync|reloadWhenIdle/);
});
