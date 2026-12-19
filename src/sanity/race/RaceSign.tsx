// Safe to edit by hand
// =============================================================================
// Home's race-day sign: where the race year stands, and this season's four jobs
// =============================================================================
// The first card on Home (studioInterface.config.ts). The big line, the bib plate
// with the date on it, a line of mile posts and four jobs all come from
// src/lib/race-phase.ts, so nothing here is typed by hand and nothing goes stale.
// Design: docs/agent/studio-design.md, section 5. Looks: race.css.
// =============================================================================

import type { ComponentType } from 'react';
import type { StudioTarget } from '../../lib/studio-kit';
import { inSeason } from '../../lib/studio-quick-jobs';
import { kitConfig } from '../kit.config';
import { useStudioLink } from '../kit/shared';
import { site } from '../../data/site';
import { isoDay } from '../../lib/race-cta';
import { ordinal } from '../../lib/raceYearSteps';
import {
  milePosts,
  monthDay,
  nextPostLine,
  raceHeadline,
  raceJobs,
  raceMoment,
  shortDay,
  type RaceJob,
} from '../../lib/race-phase';
import {
  BibGlyph,
  BoardGlyph,
  FlagGlyph,
  HeartGlyph,
  MegaphoneGlyph,
  PineGlyph,
  RunnerGlyph,
  StopwatchGlyph,
  TicketGlyph,
  TrophyGlyph,
} from './glyphs';
import { useRace } from './useRace';
import { RaceDayFacts } from './RaceDayCard';

const QUICK: StudioTarget = { tool: 'quick-update' };

/**
 * Every job opens a form or a list that already exists. `form` is a Quick update form's id:
 * the job goes there while that form is in season, and to `to` the rest of the year, when
 * Quick update does not show it.
 */
const JOBS: Record<
  RaceJob,
  { title: string; form?: string; to: StudioTarget; icon: ComponentType }
> = {
  'results-notice': {
    title: 'Tell runners the results are in',
    form: 'results-in',
    to: { create: 'announcement' },
    icon: BoardGlyph,
  },
  trekker: {
    title: 'Mark a trekker',
    form: 'mark-trekker',
    to: { pane: 'results-and-records;results' },
    icon: RunnerGlyph,
  },
  results: {
    title: 'Look at the results',
    to: { pane: 'results-and-records;results' },
    icon: TrophyGlyph,
  },
  date: { title: 'Set the race date', to: { doc: 'race', field: 'raceDate' }, icon: BibGlyph },
  fees: {
    title: 'Entry fees and caps',
    to: { pane: 'this-years-race;orderable-distance' },
    icon: TicketGlyph,
  },
  'race-year': {
    title: 'Start a new race year',
    to: { pane: 'this-years-race;race-year' },
    icon: FlagGlyph,
  },
  notice: { title: 'Put up a race notice', to: { create: 'announcement' }, icon: MegaphoneGlyph },
  volunteers: {
    title: 'Ask for volunteers',
    form: 'volunteers',
    to: { create: 'announcement' },
    icon: PineGlyph,
  },
  sponsor: { title: 'Add a sponsor', to: { create: 'sponsor' }, icon: HeartGlyph },
  'race-week-notice': {
    title: 'Put up a race-week notice',
    form: 'race-week',
    to: { create: 'announcement' },
    icon: MegaphoneGlyph,
  },
  'race-morning': {
    title: 'Change the start or parking',
    form: 'race-morning',
    to: { doc: 'race', field: 'parkingNote' },
    icon: StopwatchGlyph,
  },
  schedule: {
    title: 'Race-day schedule',
    to: { pane: 'this-years-race;orderable-scheduleItem' },
    icon: StopwatchGlyph,
  },
  urgent: {
    title: 'Urgent: a race-day change',
    form: 'urgent',
    to: { create: 'announcement' },
    icon: MegaphoneGlyph,
  },
  notices: { title: 'Race notices', to: { pane: 'announcement' }, icon: MegaphoneGlyph },
};

export function RaceSign() {
  const { facts, failed, now } = useRace();
  const linkTo = useStudioLink();

  const moment = raceMoment(facts?.raceDate, now, site.timeZone);
  const { phase, on } = moment;
  const edition = facts?.editionNumber ? ordinal(facts.editionNumber) : null;
  const ahead = phase !== 'after';
  const today = isoDay(now, site.timeZone);
  const posts = milePosts({
    moment,
    latestResultYear: facts?.latestResultYear ?? null,
    tiers: facts?.distances?.[0]?.feeTiers ?? [],
    today,
  });
  const raceDoc = linkTo({ doc: 'race', field: 'raceDate' });
  const ready = facts !== null;

  return (
    <section
      className="rs-sign"
      data-phase={phase}
      data-loading={ready || failed ? undefined : ''}
      aria-label="The race year"
      aria-busy={!ready && !failed}
    >
      <div className="rs-sign__top">
        <div className="rs-sign__words">
          <p className="rs-sign__eyebrow">
            {!ready ? '\u00a0' : ahead && edition ? `The ${edition} running` : 'The race year'}
          </p>

          <h2 className="rs-sign__big">
            {failed ? 'The race did not load' : ready ? raceHeadline(moment, edition) : '\u00a0'}
          </h2>

          <p className="rs-sign__next">
            {failed
              ? 'Everything in the menu still works. Reload the page to try again.'
              : ready
                ? nextPostLine(posts, phase === 'day')
                : '\u00a0'}
          </p>
        </div>

        {ready ? (
          <a className="rs-bib" href={raceDoc.href} onClick={raceDoc.onClick}>
            <span className="rs-bib__pins" aria-hidden />
            <span className="rs-bib__top">{ahead ? 'Race day' : 'Next race day'}</span>

            <span className="rs-bib__date">{ahead && on ? monthDay(on) : 'Not set'}</span>

            <span className="rs-bib__foot">
              {ahead && on ? `${shortDay(on).split(',')[0]}, ${on.slice(0, 4)}` : 'Set the date'}
            </span>
          </a>
        ) : null}
      </div>

      {ready ? (
        <ol className="rs-posts" aria-label="The race year, step by step">
          {posts.map((p) => (
            <li
              key={p.id}
              data-state={p.state}
              aria-current={p.state === 'next' ? 'step' : undefined}
            >
              <span className="rs-posts__dot" aria-hidden />
              <span className="rs-posts__label">{p.label}</span>
              <span className="rs-posts__when">{p.when}</span>
              {p.state === 'passed' ? <span className="rs-hide">, done</span> : null}
            </li>
          ))}
        </ol>
      ) : null}

      <div className="rs-strip" aria-hidden />

      <nav className="rs-jobs" aria-label="This season's jobs">
        {/* No jobs until the race has loaded: the wrong season's would be worse than none. */}
        {!ready && !failed
          ? [0, 1, 2, 3].map((i) => <span key={i} className="rs-job rs-job--wait" aria-hidden />)
          : null}
        {(ready || failed ? raceJobs(moment) : []).map((id, i) => {
          const job = JOBS[id];
          const inForm = kitConfig.quickUpdate?.some(
            (f) => f.id === job.form && inSeason(f.when, new Date(now)),
          );
          const link = linkTo(inForm ? QUICK : job.to);
          const Icon = job.icon;
          return (
            <a
              key={id}
              className={i === 0 ? 'rs-job rs-job--first' : 'rs-job'}
              href={link.href}
              onClick={link.onClick}
            >
              <Icon />
              <span>{job.title}</span>
            </a>
          );
        })}
      </nav>

      {ready && (phase === 'week' || phase === 'day') ? (
        <div className="rs-sign__facts">
          <RaceDayFacts facts={facts} />
        </div>
      ) : null}
    </section>
  );
}
