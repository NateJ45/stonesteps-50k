// Run: node --test src/lib/distance-facts.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { climbLine, cutoffLine } from './distance-facts.ts';

const { points } = JSON.parse(
  readFileSync(new URL('../../scripts/data/course-profile.json', import.meta.url), 'utf8'),
);

test('each distance climbs what its own laps climb', () => {
  assert.equal(climbLine(points, 7), 'About 5,200 ft of climbing');
  assert.equal(climbLine(points, 4), 'About 2,800 ft of climbing');
  assert.equal(climbLine(points, 9), null);
  assert.equal(climbLine(points, undefined), null);
});

test('the closing time becomes hours and a pace', () => {
  assert.equal(
    cutoffLine('8:30 am', '4:30 pm', 17),
    'Course closes about 4:30 pm: 8 hours, about 28 minutes a mile',
  );
  assert.equal(
    cutoffLine('8:00 am', '4:30 pm', 30.8),
    'Course closes about 4:30 pm: 8½ hours, about 16½ minutes a mile',
  );
  assert.equal(cutoffLine('8:00 am', undefined, 30.8), null);
});
