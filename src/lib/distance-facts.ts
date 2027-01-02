// Safe to edit by hand
//
// The two numbers a slow runner decides on, worked out rather than typed: how
// much each distance climbs, and what pace the course's closing time asks for.

/** A fix on the recorded run: lon, lat, elevation ft, mile, grade %, lap. */
export type Fix = number[];

/** Climb in feet, banking a rise only once it clears 10 ft (scripts/build-elevation.mjs). */
export function climbFt(elevations: number[], threshold = 10): number {
  let gain = 0;
  let ref = elevations[0] ?? 0;
  for (const e of elevations) {
    const d = e - ref;
    if (d >= threshold) gain += d;
    if (Math.abs(d) >= threshold) ref = e;
  }
  return gain;
}

/** "about 2,800 ft of climbing" for the first `loops` laps of the recorded run. */
export function climbLine(points: Fix[], loops: number | undefined): string | null {
  if (!loops) return null;
  const run = points.filter((p) => p[5] <= loops);
  // A distance with more laps than the recording holds has no honest figure.
  if (!run.length || !points.some((p) => p[5] === loops)) return null;
  const ft = Math.round(climbFt(run.map((p) => p[2])) / 100) * 100;
  return `About ${ft.toLocaleString('en-US')} ft of climbing`;
}

/** Minutes after midnight for "8:30 am" or "4:30 pm". */
export function clockMinutes(time: string | null | undefined): number | null {
  const m = /^\s*(\d{1,2})(?::(\d{2}))?\s*([ap])\.?m\.?\s*$/i.exec(time ?? '');
  if (!m) return null;
  const hour = (Number(m[1]) % 12) + (m[3].toLowerCase() === 'p' ? 12 : 0);
  return hour * 60 + Number(m[2] ?? 0);
}

/**
 * "Course closes about 4:30 pm: 8 hours, about 28 minutes a mile". The pace is
 * rounded down to the half minute, so nobody is told they have more than they do.
 */
export function cutoffLine(
  start: string | null | undefined,
  close: string | null | undefined,
  miles: number | null | undefined,
): string | null {
  const from = clockMinutes(start);
  const to = clockMinutes(close);
  if (from === null || to === null || to <= from || !miles) return null;
  const total = to - from;
  const hours = `${Math.floor(total / 60)}${total % 60 === 30 ? '½' : total % 60 ? `:${String(total % 60).padStart(2, '0')}` : ''} hours`;
  const pace = Math.floor((total / miles) * 2) / 2;
  return `Course closes about ${close?.trim()}: ${hours}, about ${String(pace).replace('.5', '½')} minutes a mile`;
}
