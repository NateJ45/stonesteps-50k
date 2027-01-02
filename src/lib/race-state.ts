// Safe to edit by hand
//
// Where the race year stands, read once for every button that depends on it.
// The rules themselves are pure and unit-tested in race-cta.ts; this file only
// fetches what they need.

import { site } from '@/data/site';
import { buildNow } from '@/lib/build-clock';
import { formatDate } from '@/lib/format-date';
import { getRace, getResultYears } from '@/lib/queries';
import { isoDay, type RaceState } from '@/lib/race-cta';

/** Pass `loaded` when the caller already has the race, to save a second read. */
export async function getRaceState(
  loaded?: Awaited<ReturnType<typeof getRace>>,
): Promise<RaceState> {
  const [race, years] = await Promise.all([
    loaded !== undefined ? loaded : getRace().catch(() => null),
    getResultYears().catch((): number[] => []),
  ]);
  const date = race?.raceDate ? new Date(race.raceDate) : null;
  const year = date ? Number(isoDay(date.getTime(), site.timeZone).slice(0, 4)) : null;
  return {
    // The footer's test: the gun time is still ahead.
    upcoming: date ? date.getTime() > buildNow() : false,
    registerUrl: race?.registerUrl ?? null,
    year,
    hasYearResults: year !== null && years.includes(year),
    dateLabel: date
      ? formatDate(
          race?.raceDate,
          { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
          site.timeZone,
        )
      : null,
    facebookUrl: race?.facebookUrl ?? null,
  };
}
