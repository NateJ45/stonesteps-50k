// Safe to edit by hand
// =============================================================================
// The race's call to action, worked out from the date
// =============================================================================
// Two questions a runner has before they press Register, both answered from
// structured data rather than typed copy (the same reasoning as entry-fees.ts):
//
//   1. What does it cost TODAY? Each fee tier carries an `endsOn` date. The
//      tier on sale is the first one that has not ended. The ticket marks it and
//      says when the price steps up, which is the honest version of urgency.
//   2. What should the phone bar say? Before race day it is the date, the
//      cheapest entry on sale and Register. After race day a bar shouting
//      Register for a race that already happened is worse than no bar, so it
//      points at the results instead.
//
// The same question decides every Register button on the site, not only the
// bar: between races (race day is over, the footer's raceIsUpcoming test) a
// button that goes to the RunSignUp page is drawn as the results button
// instead (raceButton below). Typing the next date brings Register back.
//
// The site is statically built, so "today" is the build's idea of now
// (build-clock.ts, which CI pins). DistanceTickets also re-checks in the
// browser, because a build can be a few days old when the price steps up.
// =============================================================================

import { stegaClean } from '@sanity/client/stega';

export interface DatedTier {
  label?: string | null;
  amount?: number | null;
  endsOn?: string | null;
}

export interface CurrentTier {
  /** Index into the tiers array as given, so the caller can mark that row. */
  index: number;
  amount: number;
  /** The tier after this one, when it has a price: what the price steps up to. */
  next: { amount: number; startsAfter: string } | null;
}

/**
 * "YYYY-MM-DD" for an instant in a time zone. en-CA formats dates in ISO
 * order, so plain string comparison against a Sanity `date` works.
 */
export function isoDay(ms: number, timeZone: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(ms));
}

/**
 * The tier on sale on `today` ("YYYY-MM-DD"): the first priced tier whose
 * `endsOn` is today or later. A tier with no end date is open-ended and counts
 * as on sale once the tiers before it have ended. Null when no tier carries a
 * date at all (nothing to reason from, so mark nothing) or every dated tier
 * has ended (registration for this edition is over).
 */
export function currentFeeTier(
  tiers: readonly (DatedTier | null)[] | null | undefined,
  today: string,
): CurrentTier | null {
  const list = Array.isArray(tiers) ? tiers : [];
  if (!list.some((t) => t?.endsOn)) return null;
  for (let i = 0; i < list.length; i++) {
    const t = list[i];
    if (!t || typeof t.amount !== 'number') continue;
    if (t.endsOn && t.endsOn < today) continue;
    const after = list.slice(i + 1).find((n) => typeof n?.amount === 'number');
    const next =
      after && typeof after.amount === 'number' && t.endsOn && after.amount !== t.amount
        ? { amount: after.amount, startsAfter: t.endsOn }
        : null;
    return { index: i, amount: t.amount, next };
  }
  return null;
}

/** "Feb 1": the day after `endsOn`, which is when the next price starts. */
export function dayAfterLabel(endsOn: string): string {
  const [y, m, d] = endsOn.split('-').map(Number);
  // Noon UTC keeps the calendar day the same in every zone the build runs in.
  const next = new Date(Date.UTC(y, m - 1, d + 1, 12));
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(next);
}

export interface RaceBarInput {
  /** Is race day still ahead (by the build clock)? */
  upcoming: boolean;
  /** "Sun, Oct 25", already formatted in the race's time zone. */
  shortDate: string | null;
  /** Calendar year of the race, for the results line. */
  year: number | null;
  registerUrl: string | null;
  /** The cheapest entry on sale today, if any distance has a current tier. */
  fromAmount: number | null;
}

export interface RaceBar {
  text: string;
  label: string;
  href: string;
}

/**
 * The phone action bar the race shows when Site settings has none of its own.
 * `here` is the page's public path; a bar pointing at the page you are on is
 * not drawn (the same rule pickActionBar applies to the editor's bars).
 */
export function raceActionBar(input: RaceBarInput, here: string): RaceBar | null {
  const path = here.endsWith('/') ? here : `${here}/`;
  if (input.upcoming) {
    if (!input.registerUrl) return null;
    const parts = [input.shortDate, input.fromAmount != null ? `from $${input.fromAmount}` : null];
    const text = parts.filter(Boolean).join(' · ');
    return { text, label: 'Register', href: input.registerUrl };
  }
  if (path.startsWith('/results/')) return null;
  return {
    text: input.year ? `The ${input.year} results are in` : 'The results are in',
    label: 'See results',
    href: '/results/',
  };
}

export interface RaceState {
  /** Is race day still ahead (by the build clock)? */
  upcoming: boolean;
  registerUrl: string | null;
  /** Calendar year of the race on file, in the race's time zone. */
  year: number | null;
  /** Does /results/<year>/ exist, i.e. are that year's results in? */
  hasYearResults: boolean;
  /** "Sunday, October 25, 2026", the race's own date. */
  dateLabel: string | null;
  facebookUrl: string | null;
}

/** How the button is worded: the header plate, the phone plate, or a page's own button. */
export type ButtonPlace = 'header' | 'phone' | 'page';

/** Does this link go to the race's RunSignUp sign-up page (or an event on it)? */
export function isRegisterLink(href: unknown, registerUrl: string | null | undefined): boolean {
  if (typeof href !== 'string' || !registerUrl) return false;
  // The Studio's live preview hides characters inside strings.
  const link = stegaClean(href).trim();
  const base = stegaClean(registerUrl).trim().replace(/\/+$/, '');
  if (!base || !link.startsWith(base)) return false;
  return ['', '/', '?', '#'].includes(link.charAt(base.length));
}

/** Where the results button goes: that year's page when it exists. */
export function resultsHref(state: Pick<RaceState, 'year' | 'hasYearResults'>): string {
  return state.year && state.hasYearResults ? `/results/${state.year}/` : '/results/';
}

/**
 * The button to draw for a typed one. Before the race, and for any button that
 * goes somewhere else, that is the button as typed (the same object).
 */
export function raceButton<T extends { label?: string | null; href?: string | null }>(
  button: T,
  state: RaceState,
  place: ButtonPlace = 'page',
): T | (T & { label: string; href: string }) {
  if (state.upcoming || !isRegisterLink(button.href, state.registerUrl)) return button;
  const year = state.year && state.hasYearResults ? state.year : null;
  const label = {
    header: year ? `${year} results` : 'Results',
    phone: 'Results',
    page: year ? `See the ${year} results` : 'See past results',
  }[place];
  return { ...button, label, href: resultsHref(state) };
}

/**
 * The title area's small line. Between races, a typed line that is just the
 * race's date reads "Last run ..." instead of looking like a date still ahead.
 * The day and year are tied to the month, so a phone breaks the line after the
 * weekday and never inside "October 25, 2026".
 */
export function lastRunLine<T extends string | null | undefined>(
  typed: T,
  state: Pick<RaceState, 'upcoming' | 'dateLabel'>,
): T | string {
  if (state.upcoming || !typed || !state.dateLabel) return typed;
  return stegaClean(typed as string).trim() === state.dateLabel
    ? `Last run ${(typed as string).replace(/ (?=\d)/g, '\u00a0')}`
    : typed;
}
