import assert from 'node:assert/strict';
import { test } from 'node:test';

import { RAIL_WIDTH, windowLayout, type Fold } from './window-core.ts';

const book: Fold = { x: 463, y: 0, width: 24, height: 669, active: false };
const laptop: Fold = { x: 0, y: 463, width: 669, height: 24, active: true };

test('phones keep one column, also on their side', () => {
  for (const [w, h] of [[393, 852], [956, 440], [466, 678]]) {
    const l = windowLayout(w, h, null);
    assert.deepEqual([l.rail, l.split, l.tableTop], [false, false, null]);
  }
});

test('iPad and tablet: rail on their side, list beside detail upright', () => {
  assert.equal(windowLayout(1210, 834, null).roomy, true);
  assert.equal(windowLayout(1280, 800, null).rail, true);
  const upright = windowLayout(834, 1210, null);
  assert.deepEqual([upright.rail, upright.split], [false, true]);
  // Half of an iPad's screen, beside another app: a phone again.
  assert.equal(windowLayout(600, 834, null).split, false);
});

test('iPhone Duo open: the column beside the rail ends at the fold', () => {
  const l = windowLayout(951, 669, book);
  assert.deepEqual([l.rail, l.roomy], [true, false]);
  assert.equal(RAIL_WIDTH + l.pane, 475);
  // No fold reported (an Android foldable): the middle.
  assert.equal(RAIL_WIDTH + windowLayout(951, 669, null).pane, 476);
  assert.equal(windowLayout(951, 669, { ...book, active: true }, 10).pane, l.pane - 10);
});

test('half open on a table only with the fold across and the phone bent', () => {
  assert.equal(windowLayout(669, 951, laptop).tableTop, 475);
  assert.equal(windowLayout(669, 951, { ...laptop, active: false }).tableTop, null);
  assert.equal(windowLayout(951, 669, { ...book, active: true }).tableTop, null);
});

test('Galaxy Z Fold open: a column on each side of its fold, the tabs below', () => {
  const l = windowLayout(690, 829, { x: 345, y: 0, width: 0, height: 829, active: false });
  assert.deepEqual([l.rail, l.columns, l.split, l.pane, l.tableTop], [false, true, true, 345, null]);
  // Turned: the fold lies across. Flat, a list beside its detail; half open, two planes.
  const across: Fold = { x: 0, y: 345, width: 829, height: 0, active: false };
  assert.deepEqual([windowLayout(829, 690, across).columns, windowLayout(829, 690, across).split], [false, true]);
  assert.equal(windowLayout(829, 690, { ...across, active: true }).tableTop, 345);
  // Closed: its narrow outer screen is a phone.
  assert.equal(windowLayout(344, 882, null).split, false);
});
