import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kmOf, runnerTotals } from './runner-totals.ts';

test('kilometres come from the number before K', () => {
  assert.equal(kmOf('50K'), 50);
  assert.equal(kmOf('27K'), 27);
  assert.equal(kmOf('the 27k'), 27);
  assert.equal(kmOf('Trek'), 0);
  assert.equal(kmOf(undefined), 0);
});

test('totals: finishes, first year, whole miles', () => {
  const t = runnerTotals([
    { year: 2019, distance: '50K' },
    { year: 2012, distance: '27K' },
    { year: 2024, distance: '50K' },
  ]);
  // 127 km is 78.9 miles.
  assert.deepEqual(t, { finishes: 3, firstYear: 2012, miles: 79 });
});

test('no dated finish, no tiles', () => {
  assert.equal(runnerTotals([]), null);
  assert.equal(runnerTotals([{ distance: '50K' }]), null);
});
