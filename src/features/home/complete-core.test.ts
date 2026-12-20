import assert from 'node:assert/strict';
import { test } from 'node:test';

import { completeHref } from './complete-core.ts';

const KEYS = ['map', 'guides', 'wikipedia', 'assistant', 'plan', 'kit'];
const items = (missing: string[], downloading: string[] = []) =>
  KEYS.map((key) => ({ key, done: !missing.includes(key) && !downloading.includes(key), progress: downloading.includes(key) ? 0.5 : null }));

test('downloads missing: the setup wizard, only online', () => {
  assert.equal(completeHref(items(['map', 'plan', 'kit']), true), '/onboarding');
  assert.equal(completeHref(items(['map']), false), null);
  assert.equal(completeHref(items(['map', 'plan']), false), '/prepare/plan');
});

test('4 of 6, everything downloaded: the plan and the bag, never the wizard again', () => {
  assert.equal(completeHref(items(['plan', 'kit']), true), '/prepare');
  assert.equal(completeHref(items(['plan']), true), '/prepare/plan');
  assert.equal(completeHref(items(['kit']), false), '/prepare/kit');
});

test('nothing left, or only what is already downloading', () => {
  assert.equal(completeHref(items([]), true), null);
  assert.equal(completeHref(items([], ['wikipedia']), true), null);
});
