// Safe to edit by hand
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  currentFeeTier,
  dayAfterLabel,
  isoDay,
  isRegisterLink,
  lastRunLine,
  raceActionBar,
  raceButton,
  type RaceState,
} from './race-cta.ts';

const TIERS = [
  { label: 'Through January 31', amount: 35, endsOn: '2026-01-31' },
  { label: 'February 1 to September 30', amount: 50, endsOn: '2026-09-30' },
  { label: 'October 1 to race day', amount: 60, endsOn: '2026-10-25' },
];

test('the first tier is on sale through its last day', () => {
  assert.deepEqual(currentFeeTier(TIERS, '2026-01-31'), {
    index: 0,
    amount: 35,
    next: { amount: 50, startsAfter: '2026-01-31' },
  });
});

test('the day after a tier ends, the next one is on sale', () => {
  const t = currentFeeTier(TIERS, '2026-02-01');
  assert.equal(t?.index, 1);
  assert.equal(t?.next?.amount, 60);
});

test('the last tier has no step up', () => {
  assert.deepEqual(currentFeeTier(TIERS, '2026-10-01'), { index: 2, amount: 60, next: null });
});

test('after race day nothing is on sale', () => {
  assert.equal(currentFeeTier(TIERS, '2026-12-06'), null);
});

test('tiers with no dates mark nothing', () => {
  assert.equal(currentFeeTier([{ label: 'All year', amount: 40 }], '2026-05-01'), null);
  assert.equal(currentFeeTier(null, '2026-05-01'), null);
});

test('an open-ended last tier is on sale once the dated ones end', () => {
  const t = currentFeeTier([TIERS[0], { label: 'Race day', amount: 70 }], '2026-03-01');
  assert.deepEqual(t, { index: 1, amount: 70, next: null });
});

test('isoDay uses the race time zone, not UTC', () => {
  // 03:00 UTC on Feb 1 is still Jan 31 in Cincinnati.
  assert.equal(isoDay(Date.parse('2026-02-01T03:00:00Z'), 'America/New_York'), '2026-01-31');
});

test('dayAfterLabel names the day the new price starts', () => {
  assert.equal(dayAfterLabel('2026-01-31'), 'Feb 1');
  assert.equal(dayAfterLabel('2026-09-30'), 'Oct 1');
});

const base = {
  shortDate: 'Sun, Oct 25',
  year: 2026,
  registerUrl: 'https://runsignup.com/x',
  fromAmount: 30,
};

test('before race day the bar sells the race', () => {
  assert.deepEqual(raceActionBar({ ...base, upcoming: true }, '/'), {
    text: 'Sun, Oct 25 · from $30',
    label: 'Register',
    href: 'https://runsignup.com/x',
  });
});

test('before race day with prices closed the bar still has the date', () => {
  assert.equal(
    raceActionBar({ ...base, upcoming: true, fromAmount: null }, '/')?.text,
    'Sun, Oct 25',
  );
});

test('after race day the bar points at the results, except on the results', () => {
  assert.deepEqual(raceActionBar({ ...base, upcoming: false }, '/course/'), {
    text: 'The 2026 results are in',
    label: 'See results',
    href: '/results/',
  });
  assert.equal(raceActionBar({ ...base, upcoming: false }, '/results/2026/'), null);
});

test('no register link, no bar', () => {
  assert.equal(raceActionBar({ ...base, upcoming: true, registerUrl: null }, '/'), null);
});

// The one rule for a typed button between races.
const REG = 'https://runsignup.com/Race/OH/Cincinnati/StoneSteps';
const TYPED = { label: 'Register', href: REG };
const AFTER: RaceState = {
  upcoming: false,
  registerUrl: REG,
  year: 2026,
  hasYearResults: true,
  dateLabel: 'Sunday, October 25, 2026',
  facebookUrl: null,
};

test('before the race the button is left as typed', () => {
  const state = { ...AFTER, upcoming: true };
  assert.equal(raceButton(TYPED, state), TYPED);
  assert.equal(lastRunLine('Sunday, October 25, 2026', state), 'Sunday, October 25, 2026');
});

test('race day: upcoming until the gun, between races from it (the footer test)', () => {
  const gun = Date.parse('2026-10-25T12:00:00Z');
  const at = (now: number) => raceButton(TYPED, { ...AFTER, upcoming: gun > now });
  assert.equal(at(gun - 60_000).href, REG);
  assert.equal(at(gun).href, '/results/2026/');
});

test('the day after, each place words the results button its own way', () => {
  assert.deepEqual(raceButton(TYPED, AFTER, 'header'), {
    label: '2026 results',
    href: '/results/2026/',
  });
  assert.equal(raceButton(TYPED, AFTER, 'phone').label, 'Results');
  assert.equal(raceButton(TYPED, AFTER).label, 'See the 2026 results');
  // A deep link to one distance's event is a sign-up link too.
  assert.equal(
    raceButton({ label: '50K', href: `${REG}?eventId=1` }, AFTER).href,
    '/results/2026/',
  );
});

test('no date: nothing to register for, so the results index', () => {
  const state = { ...AFTER, year: null, hasYearResults: false, dateLabel: null };
  assert.deepEqual(raceButton(TYPED, state), { label: 'See past results', href: '/results/' });
  assert.equal(lastRunLine('Sunday, October 25, 2026', state), 'Sunday, October 25, 2026');
});

test('no results for that year yet: past results', () => {
  const state = { ...AFTER, hasYearResults: false };
  assert.deepEqual(raceButton(TYPED, state), { label: 'See past results', href: '/results/' });
  assert.equal(raceButton(TYPED, state, 'header').label, 'Results');
});

test('a button that goes somewhere else is left alone', () => {
  for (const href of ['/course/', 'https://example.com/', `${REG}Volunteer`]) {
    const button = { label: 'Go', href };
    assert.equal(raceButton(button, AFTER), button);
  }
  assert.equal(isRegisterLink(REG, null), false);
});

test("the live preview's hidden characters do not hide a sign-up link", () => {
  const hidden = '\u200b\u200c\u200d\ufeff'.repeat(3);
  assert.equal(isRegisterLink(`${REG}${hidden}`, REG), true);
});

test('only a typed line that is the race date becomes "Last run"', () => {
  assert.equal(
    lastRunLine('Sunday, October 25, 2026', AFTER),
    'Last run Sunday, October\u00a025,\u00a02026',
  );
  assert.equal(
    lastRunLine('Every fall in Mt. Airy Forest', AFTER),
    'Every fall in Mt. Airy Forest',
  );
});
