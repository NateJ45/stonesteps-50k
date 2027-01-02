// Run: node --test scripts/lib/og-inputs.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { headlineFor, photoFor, strapFor } from './og-inputs.mjs';

test('a card takes the name before the bar, never the bar or what follows', () => {
  assert.equal(
    headlineFor('Stone Steps 50K and 27K Trail Run | Mt. Airy Forest, Cincinnati'),
    'Stone Steps 50K and 27K Trail Run',
  );
  assert.equal(headlineFor('The Course | Stone Steps 50K'), 'The Course');
  assert.equal(headlineFor('2025 results'), '2025 results');
});

test('the strap shows the race date only while it is still to come', () => {
  const race = { venue: 'Mt. Airy Forest', city: 'Cincinnati', raceDate: '2027-10-24T12:00:00Z' };
  assert.equal(
    strapFor(race, new Date('2027-01-01')),
    '24 October 2027 · Mt. Airy Forest, Cincinnati',
  );
  assert.equal(strapFor(race, new Date('2027-11-01')), 'Mt. Airy Forest, Cincinnati');
  assert.equal(strapFor(null), 'Mt. Airy Forest, Cincinnati');
});

test('a page card takes its own photograph, a year card takes none', () => {
  const assets = [{ originalFilename: 'stone-steps-climb.jpg', url: 'https://x/a.jpg' }];
  assert.equal(photoFor('home', assets).photo, 'https://x/a.jpg');
  assert.deepEqual(photoFor('results-2026', assets), {});
  assert.deepEqual(photoFor('course', assets), {}, 'not on the site: lettering only');
});
