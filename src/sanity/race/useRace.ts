// Safe to edit by hand
// =============================================================================
// What the race year looks like right now, read once for the sign and the card
// =============================================================================
// Published documents only: the sign says what the website says, so a date still
// sitting in a draft does not count yet. Re-read every five minutes, when the
// window gets focus and a few seconds after a Publish.
// =============================================================================

import { useEffect, useState } from 'react';
import { useClient } from 'sanity';
import { API_VERSION, PUBLISHED_EVENT } from '../kit/shared';
import type { DatedTier } from '../../lib/race-cta';

export interface RaceFacts {
  raceDate: string | null;
  editionNumber: number | null;
  startArea: string | null;
  parkingNote: string | null;
  latestResultYear: number | null;
  distances: { name: string | null; startTime: string | null; feeTiers: DatedTier[] | null }[];
  /** The notice at the top of every page: the same pick the site makes (getActiveAnnouncement). */
  notice: { message: string | null; endDate: string | null } | null;
}

const LIVE = '!(_id in path("drafts.**")) && !(_id in path("versions.**"))';
const QUERY = `{
  ...*[_type == "race" && ${LIVE}][0]{ raceDate, editionNumber, startArea, parkingNote },
  "latestResultYear": *[_type == "raceResult" && ${LIVE}] | order(year desc)[0].year,
  "distances": *[_type == "distance" && ${LIVE}] | order(orderRank asc){ name, startTime, feeTiers[]{ amount, endsOn } },
  "notice": *[_type == "announcement" && ${LIVE} && enabled == true
    && (!defined(startDate) || startDate <= $now) && (!defined(endDate) || endDate >= $now)]
    | order(select(style == "urgent" => 0, style == "highlight" => 1, 2) asc, endDate asc)[0]{ message, endDate }
}`;

export type RaceState = { facts: RaceFacts | null; failed: boolean; now: number };

export function useRace(): RaceState {
  const client = useClient({ apiVersion: API_VERSION });
  const [state, setState] = useState<RaceState>({ facts: null, failed: false, now: Date.now() });

  useEffect(() => {
    let live = true;
    let soon: number | undefined;
    const load = () => {
      const now = Date.now();
      client
        .fetch<RaceFacts>(QUERY, { now: new Date(now).toISOString() })
        .then((facts) => live && setState({ facts, failed: false, now }))
        // Keep what is on screen; only a first read that fails has nothing to show.
        .catch(() => live && setState((s) => ({ ...s, failed: s.facts === null, now })));
    };
    const afterPublish = () => {
      window.clearTimeout(soon);
      soon = window.setTimeout(load, 4000);
    };
    load();
    const timer = window.setInterval(load, 5 * 60_000);
    window.addEventListener('focus', load);
    window.addEventListener(PUBLISHED_EVENT, afterPublish);
    return () => {
      live = false;
      window.clearInterval(timer);
      window.clearTimeout(soon);
      window.removeEventListener('focus', load);
      window.removeEventListener(PUBLISHED_EVENT, afterPublish);
    };
  }, [client]);

  return state;
}
