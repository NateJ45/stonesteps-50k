// The Studio's race year: the boundaries between after, building up, race week and race day.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { milePosts, nextPostLine, raceHeadline, raceJobs, raceMoment } from './race-phase.ts';

const TZ = 'America/New_York';
const RACE = '2027-10-24T12:00:00Z'; // 8:00 am in Cincinnati
const at = (iso: string) => raceMoment(RACE, Date.parse(iso), TZ);

test('days are calendar days in the race time zone', () => {
  // 11pm the night before is 03:00Z on race day: still one day to go.
  assert.deepEqual(at('2027-10-24T03:00:00Z'), { phase: 'week', days: 1, on: '2027-10-24' });
  assert.equal(at('2027-10-24T04:30:00Z').phase, 'day');
  // The evening of race day is the 25th in UTC, and it is still race day.
  assert.equal(at('2027-10-25T02:00:00Z').phase, 'day');
  assert.deepEqual(at('2027-10-25T05:00:00Z'), { phase: 'after', days: 1, on: '2027-10-24' });
});

test('race week is ten days to one day out', () => {
  assert.equal(at('2027-10-13T16:00:00Z').phase, 'building');
  assert.equal(at('2027-10-14T16:00:00Z').phase, 'week');
});

test('the clocks going back do not shift the count', () => {
  const m = raceMoment('2027-11-14T13:00:00Z', Date.parse('2027-11-04T16:00:00Z'), TZ);
  assert.equal(m.days, 10);
});

test('no date, or a broken one, reads as after the race', () => {
  for (const d of [null, undefined, '', 'soon']) {
    assert.deepEqual(raceMoment(d, 0, TZ), { phase: 'after', days: null, on: null });
  }
});

test('the headline', () => {
  assert.equal(raceHeadline(at('2027-10-24T13:00:00Z'), '25th'), 'It is race day');
  assert.equal(raceHeadline(at('2027-10-23T16:00:00Z'), '25th'), '1 day to race day');
  assert.equal(raceHeadline(at('2027-12-01T16:00:00Z'), '25th'), 'The 25th running is done');
  assert.equal(raceHeadline(raceMoment(null, 0, TZ), null), 'No race date yet');
});

const tiers = [
  { amount: 1, endsOn: '2027-01-31' },
  { amount: 2, endsOn: '2027-09-30' },
  { amount: 3, endsOn: '2027-10-24' },
];

test('mile posts while building up: price steps fall the day after a tier ends', () => {
  const posts = milePosts({
    moment: at('2027-03-01T16:00:00Z'),
    latestResultYear: 2026,
    tiers,
    today: '2027-03-01',
  });
  assert.deepEqual(
    posts.map((p) => [p.id, p.when, p.state]),
    [
      ['results', 'in', 'passed'],
      ['date', 'done', 'passed'],
      ['price-0', 'Feb 1', 'passed'],
      ['price-1', 'Oct 1', 'next'],
      ['week', 'Oct 14', 'ahead'],
      ['day', 'Oct 24', 'ahead'],
    ],
  );
  assert.equal(nextPostLine(posts), 'Next: price goes up, Oct 1.');
  // On the day itself "Next: race day" would be silly.
  const day = [{ id: 'day', label: 'Race day', when: 'Oct 24', state: 'next' as const }];
  assert.match(nextPostLine(day, true), /^What runners see right now/);
});

test('mile posts after the race: the next date is the post to reach, never a guess', () => {
  const posts = milePosts({
    moment: at('2027-12-01T16:00:00Z'),
    latestResultYear: 2027,
    tiers,
    today: '2027-12-01',
  });
  assert.equal(posts.find((p) => p.id === 'results')?.state, 'passed');
  assert.equal(posts.find((p) => p.state === 'next')?.id, 'date');
  assert.equal(
    nextPostLine(posts),
    'Set the next race date and the rest of the year fills itself in.',
  );
  assert.ok(posts.slice(3).every((p) => p.when === 'not set'));
});

test('results still on their way are the next post', () => {
  const posts = milePosts({
    moment: at('2027-10-26T16:00:00Z'),
    latestResultYear: 2026,
    tiers: [],
    today: '2027-10-26',
  });
  assert.equal(posts.find((p) => p.state === 'next')?.id, 'results');
  assert.match(nextPostLine(posts), /^The 2027 results are not in yet\./);
});

test('last year missing does not stop the line', () => {
  const posts = milePosts({
    moment: at('2027-03-01T16:00:00Z'),
    latestResultYear: null,
    tiers: [],
    today: '2027-03-01',
  });
  assert.equal(posts[0].when, 'not in yet');
});

test('four jobs in every phase, and no job twice', () => {
  for (const d of ['2027-03-01', '2027-10-20', '2027-10-24', '2027-11-01', '2027-12-30']) {
    const jobs = raceJobs(at(`${d}T16:00:00Z`));
    assert.equal(jobs.length, 4);
    assert.equal(new Set(jobs).size, 4);
  }
  assert.equal(raceJobs(at('2027-11-01T16:00:00Z'))[0], 'results-notice');
  assert.equal(raceJobs(at('2027-12-30T16:00:00Z'))[0], 'date');
});
