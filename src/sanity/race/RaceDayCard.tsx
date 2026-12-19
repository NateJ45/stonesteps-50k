// Safe to edit by hand
// =============================================================================
// "What does the website say right now?": start times, parking, the notice
// =============================================================================
// RaceDayCard sits at the foot of the menu all year. RaceDayFacts is the same
// answer inside the sign on Home in race week and on race day, when it is read on
// a phone at The Oval.
// =============================================================================

import { site } from '../../data/site';
import { isoDay } from '../../lib/race-cta';
import { monthDay, raceMoment } from '../../lib/race-phase';
import { useStudioLink } from '../kit/shared';
import { useRace, type RaceFacts } from './useRace';

export function RaceDayFacts({ facts }: { facts: RaceFacts }) {
  const linkTo = useStudioLink();
  const schedule = linkTo({ pane: 'this-years-race;orderable-distance' });
  const race = linkTo({ doc: 'race', field: 'parkingNote' });
  const notices = linkTo({ pane: 'announcement' });
  const until = facts.notice?.endDate;
  return (
    <dl className="rs-facts">
      <div>
        <dt>Starts</dt>
        <dd>
          <a href={schedule.href} onClick={schedule.onClick}>
            {facts.distances.map((d) => `${d.name} ${d.startTime ?? 'not set'}`).join(', ') ||
              'Not set'}
          </a>
        </dd>
      </div>
      <div>
        <dt>Parking</dt>
        <dd>
          <a href={race.href} onClick={race.onClick}>
            {facts.parkingNote || 'Nothing written yet'}
          </a>
        </dd>
      </div>
      <div>
        <dt>Notice up</dt>
        <dd>
          <a href={notices.href} onClick={notices.onClick}>
            {facts.notice?.message
              ? `${facts.notice.message}${until ? ` (until ${monthDay(isoDay(Date.parse(until), site.timeZone))})` : ''}`
              : 'None'}
          </a>
        </dd>
      </div>
    </dl>
  );
}

export function RaceDayCard() {
  const { facts, now } = useRace();
  const linkTo = useStudioLink();
  if (!facts) return null;
  const { phase, days, on } = raceMoment(facts.raceDate, now, site.timeZone);
  const ahead = phase !== 'after' && on;
  const link = linkTo({ doc: 'race' });
  return (
    <a className="rs-card" href={link.href} onClick={link.onClick}>
      <span className="rs-card__line">
        <b>{phase === 'day' ? 'Race day' : ahead ? monthDay(on) : 'No race date'}</b>
        <span>
          {phase === 'day' ? 'today' : ahead ? `${days} ${days === 1 ? 'day' : 'days'}` : 'set it'}
        </span>
      </span>
      <span className="rs-card__line">
        {facts.distances.map((d) => (
          <span key={d.name}>
            {d.name} {d.startTime ?? ''}
          </span>
        ))}
      </span>
      <span className="rs-card__notice">
        {facts.notice?.message ? `Notice: ${facts.notice.message}` : 'No notice is up'}
      </span>
    </a>
  );
}
