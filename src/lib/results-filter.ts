// Safe to edit by hand
//
// "How did people like me do": the line above a results list, for whichever
// rows are showing. Used by the year page at build time (everybody) and by its
// small script when a filter changes, so the two can never disagree.

import { formatRaceTime } from './race-time.ts';

export interface FieldRow {
  timeSeconds?: number | null;
  /** Early starters: a real time, but never the "fastest" (race rule). */
  trekker?: boolean | null;
}

export function fieldSummary(rows: readonly FieldRow[]): string {
  const count = `${rows.length} ${rows.length === 1 ? 'finisher' : 'finishers'}`;
  const timed = rows
    .filter((r): r is FieldRow & { timeSeconds: number } => (r.timeSeconds ?? 0) > 0)
    .sort((a, b) => a.timeSeconds - b.timeSeconds);
  if (!timed.length) return count;
  // One finisher has nothing to compare, and two have no middle.
  if (rows.length === 1) return `${count} · ${formatRaceTime(timed[0].timeSeconds)}`;
  const mid = (timed.length - 1) / 2;
  const middle = Math.round(
    (timed[Math.floor(mid)].timeSeconds + timed[Math.ceil(mid)].timeSeconds) / 2,
  );
  const fastest = timed.find((r) => !r.trekker);
  return [
    count,
    fastest && `fastest ${formatRaceTime(fastest.timeSeconds)}`,
    timed.length > 2 && `middle time ${formatRaceTime(middle)}`,
    `last ${formatRaceTime(timed[timed.length - 1].timeSeconds)}`,
  ]
    .filter(Boolean)
    .join(' · ');
}
