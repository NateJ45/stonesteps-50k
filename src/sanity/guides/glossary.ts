// Safe to edit by hand. How to write an entry: docs/agent/studio-guides.md, "The glossary".
import type { GlossaryEntry } from '../../lib/guide-glossary.ts';

/** This site's own words. An entry with the same `word` as a shared one replaces what it gives. */
export const GLOSSARY: GlossaryEntry[] = [
  // ── The race ──
  {
    word: 'Trekker',
    means:
      'A runner who takes the optional early start. They get a finishing time, but cannot win an award or set a record.',
    more: 'The timer lists trekkers on RunSignUp, and the website marks them when the results come in.',
    also: ['early starter'],
    guide: 'mark-a-trekker',
  },
  {
    word: 'Race year',
    means:
      'One running of the race, with everything that changes for it: the date, the prices, the schedule and the sponsors.',
    guide: 'yearly-checklist',
  },
  {
    word: 'Packet pickup',
    means: 'Where and when runners collect their race number before the start.',
    also: ['bib pickup'],
    guide: 'race-day-schedule',
  },
  {
    word: 'Bib',
    means:
      'The number a runner pins to their shirt. On Home, the date of the race is drawn on one.',
  },
  {
    word: 'Cutoff',
    means: 'The time a part of the course closes. A runner who is not through by then has to stop.',
  },
  {
    word: 'Aid station',
    means: 'A table on the course with water and food for the runners.',
  },
  {
    word: 'Course feature',
    means:
      'A short note about one part of the trail. It shows on the home page and the course page.',
    guide: 'course-features',
  },
  {
    word: 'GPS track',
    means:
      'A recording of exactly where the course goes. The map and the elevation chart are drawn from it.',
  },
  // ── Signing up and paying ──
  {
    word: 'RunSignUp',
    means: 'The outside website where runners sign up and pay, and where the results are posted.',
    guide: 'registration-opens',
  },
  {
    word: 'Event id',
    means:
      'The number RunSignUp gives each distance, new every year. It sends the Register button to the right sign-up form.',
    guide: 'registration-opens#The 50K and the 27K',
  },
  {
    word: 'Entry cap',
    means: 'The most runners a distance can take. It is printed on the ticket for that distance.',
    guide: 'entry-fees#The entry caps',
  },
  {
    word: 'Fee tier',
    means:
      'One price and the day it ends. Each distance has a few, going up as the race gets closer.',
    also: ['entry fee tier', 'price ladder'],
    guide: 'entry-fees#The prices',
  },
  {
    word: 'Ticket',
    means: 'The card on the website for one distance, with its prices, its cap and its start time.',
    guide: 'entry-fees',
  },
  // ── Results ──
  {
    word: 'Timer',
    means: 'The company that times the race and posts the results on RunSignUp.',
    guide: 'results-after-race-day',
  },
  {
    word: 'Import',
    means: 'The website taking new or corrected results in from RunSignUp. It happens by itself.',
    guide: 'results-after-race-day',
  },
  {
    word: 'Age group',
    means: 'Runners of a similar age, ranked against each other as well as against everyone.',
  },
  // ── This Studio ──
  {
    word: 'Race notice',
    means: 'One line across the top of every page, up until the day you choose.',
    also: ['race-week notice'],
    guide: 'race-notices',
  },
  {
    word: 'Not confirmed',
    means:
      'A small marker on the website for something the race has not checked yet. Only the race director should clear it.',
    guide: 'the-not-confirmed-marker',
  },
  {
    word: 'Race checklist',
    means:
      'The list on Home of what should be true whenever a runner looks at the website. Most of it ticks itself.',
    guide: 'home-page',
  },
  {
    word: 'Patch',
    means:
      'The badge each sponsor gets on the home page. One with no logo shows their name instead.',
    guide: 'sponsors',
  },
];

/** Shared words this Studio has no use for, by `word`. */
export const GLOSSARY_LEAVE_OUT: string[] = [
  'Banner message', // here it is a race notice
  'Popup',
  'Short link',
];
