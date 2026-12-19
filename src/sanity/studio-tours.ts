// Safe to edit by hand
// =============================================================================
// This site's Studio tours, welcome and "What's new" (PORTS.md card 137)
// =============================================================================
// Plain data, kept out of kit.config.ts so src/lib/studio-tour.test.ts can read
// it in bare Node and catch a typo (a welcome naming a tour that is not there,
// an em-dash, a date that is not a date). kit.config.ts passes these on as
// `tours`, `welcome` and `whatsNew`. Anchors and shapes: docs/agent/studio-kit.md,
// "Spotlight tours". The plan behind the jobs: docs/agent/studio-plan.md.
//
// Words: plain, warm, no em-dashes, one idea per step, under ~40 words a body.
// The repo is public: no names, emails or private details.
// =============================================================================

import type { TourDef, WelcomeConfig, WhatsNewEntry } from '../lib/studio-tour.ts';

export const TOURS: TourDef[] = [
  {
    id: 'first-visit',
    title: 'Your first visit',
    role: 'staff',
    firstRun: true,
    steps: [
      {
        anchor: 'home-banner',
        title: 'This is Home',
        short: 'Home',
        meaning: 'home',
        body: 'The Studio opens here every time. The green sign says how far off race day is and puts this season’s jobs first.',
      },
      {
        anchor: 'home-this-week',
        title: 'The race checklist',
        short: 'Checklist',
        meaning: 'step',
        body: 'It ticks itself as things get done, and race-week jobs only appear in race week. All ticked means there is nothing to do.',
      },
      {
        anchor: 'tool-quick-update',
        title: 'Quick update',
        short: 'Quick update',
        meaning: 'notice',
        body: 'The jobs you do from your phone, laid out for the time of year: a race-week notice, a change on race morning, the results, a sponsor.',
      },
      {
        anchor: 'tool-structure',
        title: 'Content',
        short: 'Content',
        meaning: 'content',
        body: 'Every list on the website, one card each. The race’s own lists have rows of their own above it, so most days you will not need this.',
      },
      {
        anchor: 'tool-presentation',
        title: 'Live preview',
        short: 'Preview',
        meaning: 'preview',
        body: 'The website as runners see it, with your unpublished changes in place. Click any words to edit them right there.',
      },
      {
        anchor: 'home-help',
        title: 'Help, any time',
        short: 'Help',
        meaning: 'help',
        body: 'The Site Guide has a page for every job, and you can search it. A "How to" beside a box opens the part that explains it.',
      },
    ],
  },
  {
    id: 'helper-start',
    title: 'For the developer',
    role: 'editor',
    firstRun: true,
    steps: [
      {
        anchor: 'home-banner',
        title: 'This is Home',
        short: 'Home',
        meaning: 'home',
        body: 'The race director’s starting point. Checklist, live status and the jobs by season.',
      },
      {
        // Upkeep starts closed; opening the tool opens its group, so its row can be lit.
        goTo: { tool: 'checkup' },
        anchor: 'tool-checkup',
        title: 'Checkup',
        short: 'Checkup',
        meaning: 'checkup',
        body: 'The race rules (date, prices, records, trekkers) and the generic ones, each with a link to the fix.',
      },
      {
        goTo: { tool: 'media' },
        anchor: 'tool-media',
        title: 'Media',
        short: 'Media',
        meaning: 'image',
        body: 'Every uploaded image. Not in the race director’s view, so nobody deletes a picture a page still uses.',
      },
      {
        anchor: 'tool-structure',
        title: 'Hidden panes',
        short: 'Content',
        meaning: 'content',
        body: 'Race days and the hand-typed records list are hidden from the staff view. The weather script and the results import own them.',
      },
    ],
  },
  {
    id: 'quick-update',
    title: 'How this screen works',
    tool: 'quick-update',
    steps: [
      {
        anchor: 'quick-list',
        title: 'The jobs for this time of year',
        short: 'Jobs',
        meaning: 'quickUpdate',
        body: 'Each tile is one job, and it only shows in its season. Race week brings the notices; the weeks after bring the results.',
      },
      {
        title: 'Cannot see a job?',
        short: 'Seasons',
        meaning: 'times',
        body: 'Then it is out of season. You can still do it from the menu: notices under Race notices, the start time and parking under Race day.',
      },
    ],
  },
  {
    id: 'publish',
    title: 'Editing and publishing',
    steps: [
      {
        anchor: 'tool-structure',
        title: 'Open anything to change it',
        short: 'Open',
        meaning: 'content',
        body: 'Pick a list in the menu, or open Content to see them all. Every change saves itself as you type, privately. Nobody sees it yet.',
      },
      {
        goTo: { doc: 'race', type: 'race' },
        anchor: 'editor-publish',
        title: 'Publish puts it on the website',
        short: 'Publish',
        meaning: 'publishing',
        body: 'Press Publish when you are happy. The website rebuilds itself in a few minutes.',
      },
      {
        anchor: 'navbar-status',
        title: 'Is it live yet?',
        short: 'Live?',
        meaning: 'preview',
        body: 'The small line at the top right says when your change is on the website. No need to keep refreshing.',
      },
      {
        anchor: 'editor-history',
        title: 'Changed your mind?',
        short: 'Undo',
        meaning: 'restore',
        body: 'History lists the changes from the last few days, and can put one back. Anything you delete waits in the Trash, under Upkeep.',
      },
    ],
  },
  {
    id: 'race-year',
    title: 'Starting a new race year',
    steps: [
      {
        goTo: { pane: 'this-years-race' },
        anchor: 'shell-rail',
        title: 'This year’s race',
        short: 'Race',
        meaning: 'event',
        body: 'This part of the menu holds everything that changes from one running to the next: the date, the distances, the schedule, the sponsors.',
      },
      {
        goTo: { doc: 'race', type: 'race', field: 'raceDate' },
        anchor: 'field:raceDate',
        title: 'The date first',
        short: 'Date',
        meaning: 'times',
        body: 'Race day moves the countdown, the footer and the date Google shows. It is the one field everything else reads.',
      },
      {
        goTo: { pane: 'this-years-race;race-year' },
        title: 'The checklist for the year',
        short: 'Checklist',
        meaning: 'step',
        body: 'New race year, in the menu, lists the rest in order, with what is already done ticked off.',
      },
    ],
  },
];

export const WELCOME: WelcomeConfig = {
  title: 'Welcome to the race website’s Studio',
  body: 'This is where the website is kept up to date: the race date, the prices, the notices across the top of the page, the sponsors.',
  points: [
    'Nothing you do here is public until you press Publish.',
    'There is an Undo for almost everything.',
    'Most weeks it needs nothing. Race week, it needs a few taps from your phone.',
  ],
  tour: 'first-visit',
};

export const WHATS_NEW: WhatsNewEntry[] = [
  {
    date: '2026-12-19',
    title: 'A new desk for the race',
    items: [
      'Everything is in the green menu on the left: this year’s race, the results, the website. On a phone, tap the menu button.',
      'Home opens on the race year: how long to race day, what comes next, and the four jobs for the season.',
      'Race notices, pages and downloads are tables now. You can search them and see which notices are showing.',
      'When you open something, Publish is at the top, with a short list of what is still missing.',
      'Press Ctrl and K (Command and K on a Mac) to jump to anything by name.',
    ],
    tour: 'first-visit',
  },
  {
    date: '2026-10-19',
    title: 'Quick update follows the race year',
    items: [
      'Race week: put up a notice, or change the start time or the parking, from your phone.',
      'After the race: look at the results, tell runners they are in, and mark a trekker.',
      'Each job only shows in its season, so the screen stays short.',
      'The checklist on Home now follows the calendar too.',
    ],
    tour: 'quick-update',
  },
];
