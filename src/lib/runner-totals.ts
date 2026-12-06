// Safe to edit by hand
// =============================================================================
// The totals tiles on a runner page (src/pages/runners/[slug].astro)
// =============================================================================
// Finishes, the first year on file, and the miles those finishes add up to.
//
// MILES COME FROM THE DISTANCE NAME. "50K" is 50 kilometres and "27K" is 27, so
// the number in the name is the distance; a name with no "<n>K" in it adds
// nothing rather than a guess. Rounded to whole miles because the course is
// not measured closer than that and a decimal would claim it was.
//
// Pure, so it is unit-tested (runner-totals.test.ts).
// =============================================================================

const KM_TO_MILES = 0.621371;

type Finish = { year?: number | null; distance?: string | null };

export type RunnerTotals = { finishes: number; firstYear: number; miles: number };

/** Kilometres in a distance name ("50K" -> 50), or 0 when the name has none. */
export function kmOf(distance: string | null | undefined): number {
  const m = /(\d+(?:\.\d+)?)\s*k\b/i.exec(distance ?? '');
  return m ? Number(m[1]) : 0;
}

/** The three totals, or null when the runner has no dated finish on file. */
export function runnerTotals(results: readonly Finish[]): RunnerTotals | null {
  const years = results.map((r) => r.year).filter((y): y is number => typeof y === 'number');
  if (years.length === 0) return null;
  const km = results.reduce((sum, r) => sum + kmOf(r.distance), 0);
  return {
    finishes: results.length,
    firstYear: Math.min(...years),
    miles: Math.round(km * KM_TO_MILES),
  };
}
