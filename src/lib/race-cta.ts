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
// The site is statically built, so "today" is the build's idea of now
// (build-clock.ts, which CI pins). DistanceTickets also re-checks in the
// browser, because a build can be a few days old when the price steps up.
// =============================================================================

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
