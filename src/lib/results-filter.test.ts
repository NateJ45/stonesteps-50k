// Run: node --test src/lib/results-filter.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fieldSummary } from './results-filter.ts';
import { formatRaceTime } from './race-time.ts';

test('the line counts the rows and gives the fastest, middle and last', () => {
  const rows = [
    { timeSeconds: 9000 },
    { timeSeconds: 7000, trekker: true },
    { timeSeconds: 8000 },
    { timeSeconds: 12000 },
  ];
  assert.equal(
    fieldSummary(rows),
    `4 finishers · fastest ${formatRaceTime(8000)} · middle time ${formatRaceTime(8500)} · last ${formatRaceTime(12000)}`,
  );
  assert.equal(fieldSummary([{ timeSeconds: 9000 }]), `1 finisher · ${formatRaceTime(9000)}`);
  assert.equal(
    fieldSummary([{ timeSeconds: 9000 }, { timeSeconds: 7000 }]),
    `2 finishers · fastest ${formatRaceTime(7000)} · last ${formatRaceTime(9000)}`,
  );
  assert.equal(fieldSummary([{}]), '1 finisher');
  assert.equal(fieldSummary([]), '0 finishers');
});
