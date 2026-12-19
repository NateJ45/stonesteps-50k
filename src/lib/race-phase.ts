// Safe to edit by hand
// =============================================================================
// Where the race year stands: after the race, building up, race week, race day
// =============================================================================
// The Studio's Home opens on this (src/sanity/race/RaceSign.tsx, design in
// docs/agent/studio-design.md). It changes the order of things and what is said
// first; it never hides a job, because the menu and Ctrl K hold them all.
//
// Days are counted on the calendar in the race's own time zone, not in hours: at
// 11pm the night before, it is one day to race day. Pure, so race-phase.test.ts
// can pin every boundary.
// =============================================================================

import { isoDay, type DatedTier } from './race-cta.ts';

export type RacePhase = 'after' | 'building' | 'week' | 'day';

/** Race week starts this many days out: the same ten the race checklist uses. */
export const RACE_WEEK_DAYS = 10;
/** How long results and trekkers stay the first job after a race. */
export const RESULTS_DAYS = 30;

export interface RaceMoment {
  phase: RacePhase;
  /** Days to the race (building, week), since it (after), 0 on the day. Null with no date. */
  days: number | null;
  /** The race's calendar day, "YYYY-MM-DD". */
  on: string | null;
}

const DAY_MS = 86_400_000;
const dayNumber = (iso: string) => Date.parse(`${iso}T12:00:00Z`) / DAY_MS;
const shift = (iso: string, by: number) =>
  new Date(Date.parse(`${iso}T12:00:00Z`) + by * DAY_MS).toISOString().slice(0, 10);

export function raceMoment(
  raceDate: string | null | undefined,
  now: number,
  timeZone: string,
): RaceMoment {
  const at = raceDate ? Date.parse(raceDate) : NaN;
  if (Number.isNaN(at)) return { phase: 'after', days: null, on: null };
  const on = isoDay(at, timeZone);
  const away = Math.round(dayNumber(on) - dayNumber(isoDay(now, timeZone)));
  if (away === 0) return { phase: 'day', days: 0, on };
  if (away < 0) return { phase: 'after', days: -away, on };
  return { phase: away <= RACE_WEEK_DAYS ? 'week' : 'building', days: away, on };
}

/** "Sun, Oct 25" for a calendar day. */
export function shortDay(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T12:00:00Z`));
}

/** "Oct 25": the mile posts have no room for the weekday. */
export function monthDay(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T12:00:00Z`));
}

/** The sign's big line. */
export function raceHeadline(m: RaceMoment, edition: string | null): string {
  if (m.phase === 'day') return 'It is race day';
  if (m.days === null) return 'No race date yet';
  if (m.phase === 'after') return edition ? `The ${edition} running is done` : 'The race is done';
  return `${m.days} ${m.days === 1 ? 'day' : 'days'} to race day`;
}

// -----------------------------------------------------------------------------
// The mile posts
// -----------------------------------------------------------------------------

export interface MilePost {
  id: string;
  label: string;
  /** What is under the label: "Oct 25", "not set". */
  when: string;
  state: 'passed' | 'next' | 'ahead' | 'unset';
}

export interface MilePostInput {
  moment: RaceMoment;
  /** The newest year with results on file. */
  latestResultYear: number | null;
  /** The fee tiers of one distance, oldest first. */
  tiers: readonly (DatedTier | null)[];
  /** Today, "YYYY-MM-DD" in the race's time zone. */
  today: string;
}

/**
 * The race year as a short line of posts. Every one is worked out from something on
 * file, and one with nothing on file says "not set" rather than guessing a date.
 */
export function milePosts({ moment, latestResultYear, tiers, today }: MilePostInput): MilePost[] {
  const { phase, on } = moment;
  const posts: MilePost[] = [];
  const add = (id: string, label: string, date: string | null, done: boolean, when?: string) =>
    posts.push({
      id,
      label,
      when: when ?? (date ? monthDay(date) : 'not set'),
      state: done ? 'passed' : date || when ? 'ahead' : 'unset',
    });

  if (phase === 'after') {
    const year = on ? Number(on.slice(0, 4)) : null;
    if (on) add('raced', `${year} race`, on, true);
    if (year) {
      const inNow = latestResultYear !== null && latestResultYear >= year;
      add('results', 'Results in', null, inNow, inNow ? String(year) : 'on their way');
    }
    add('date', 'New race date', null, false);
    add('prices', 'New prices', null, false);
    add('week', 'Race week', null, false);
    add('day', 'Race day', null, false);
  } else if (on) {
    const last = Number(on.slice(0, 4)) - 1;
    const lastIn = latestResultYear !== null && latestResultYear >= last;
    add('results', `${last} results`, null, lastIn, lastIn ? 'in' : 'not in yet');
    add('date', 'Date set', null, true, 'done');
    // A price step is the day after a tier ends, when another tier follows it.
    tiers.forEach((t, i) => {
      const after = tiers.slice(i + 1).some((n) => typeof n?.amount === 'number');
      if (!t?.endsOn || !after || t.endsOn >= on) return;
      const step = shift(t.endsOn, 1);
      add(`price-${i}`, 'Price goes up', step, step <= today);
    });
    add('week', 'Race week', shift(on, -RACE_WEEK_DAYS), phase !== 'building');
    add('day', 'Race day', on, false);
  }

  const next = posts.find((p) => p.state === 'ahead') ?? posts.find((p) => p.state === 'unset');
  if (next) next.state = 'next';
  return posts;
}

/** The whole line in one sentence, for a phone: "Next: price goes up, Feb 1." */
export function nextPostLine(posts: MilePost[], raceDay = false): string {
  const next = posts.find((p) => p.state === 'next');
  if (!next) return '';
  if (next.id === 'day' && posts.every((p) => p === next || p.state === 'passed') && raceDay) {
    return 'What runners see right now is at the bottom of this sign.';
  }
  if (next.id === 'results') {
    const year =
      next.label.match(/\d{4}/)?.[0] ?? posts.find((p) => p.id === 'raced')?.label.slice(0, 4);
    return `The ${year} results are not in yet. They come from RunSignUp by themselves.`;
  }
  if (next.state === 'next' && next.when === 'not set') {
    return 'Set the next race date and the rest of the year fills itself in.';
  }
  return `Next: ${next.label.charAt(0).toLowerCase()}${next.label.slice(1)}, ${next.when}.`;
}

// -----------------------------------------------------------------------------
// The season's jobs
// -----------------------------------------------------------------------------

export type RaceJob =
  | 'results-notice'
  | 'trekker'
  | 'results'
  | 'date'
  | 'fees'
  | 'race-year'
  | 'notice'
  | 'volunteers'
  | 'sponsor'
  | 'race-week-notice'
  | 'race-morning'
  | 'schedule'
  | 'urgent'
  | 'notices';

/** Four jobs, the likeliest first. */
export function raceJobs(m: RaceMoment): RaceJob[] {
  switch (m.phase) {
    case 'day':
      return ['urgent', 'race-morning', 'notices', 'schedule'];
    case 'week':
      return ['race-week-notice', 'race-morning', 'schedule', 'urgent'];
    case 'building':
      return ['notice', 'fees', 'volunteers', 'sponsor'];
    default:
      return m.days !== null && m.days <= RESULTS_DAYS
        ? ['results-notice', 'trekker', 'results', 'date']
        : ['date', 'fees', 'race-year', 'notice'];
  }
}
