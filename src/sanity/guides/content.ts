// Safe to edit by hand
// =============================================================================
// Site Guide content: plain-language pages for the race director
// =============================================================================
// This is DATA, not code: each guide is a page of typed blocks, drawn by the kit
// (src/sanity/kit/guide/). It lives in the repo so it can never be deleted by
// accident, and so whoever runs this race next inherits it with the site.
//
// WHO THIS IS WRITTEN FOR: somebody who directs a race, opens the Studio about
// once a month, and never asked to learn one. Every page is one job.
//
// How to write one, with every block: docs/agent/studio-guides.md. In short:
//   - The answer first. Background goes in a fold-out.
//   - `backticks` for a THING YOU CLICK OR SEE, exactly as the Studio writes it.
//     src/lib/guide-wording.test.ts fails on a name that is not in the Studio.
//   - **double asterisks** for emphasis, and for anything typed.
//   - [the words](guide:slug) or [the words](guide:slug#Heading) to link a guide.
//   - A fold with `fix: true` is also listed under "Something's wrong?" on the
//     guides home, so title it the way a person would say the problem.
//   - Where the Studio works a number out (which running this is, the caps, the
//     dates), point at it. A number typed here is wrong next year.
//   - No em-dashes. `checked` is the day somebody last followed the page.
//   - Never change a slug. The "How to" chips and the checklists link to them.
// =============================================================================

import type { KitGuideBlock } from '../kit/guide/GuidePage';
import type { FieldGuideMap, StudioTarget } from '../../lib/studio-kit';

export type DiyLevel = 'self' | 'ask' | 'mixed';

/** Where a "Take me there" link goes: a page, a list, a tool, or something new. */
export type PathLink = StudioTarget;

/** Every block a guide can hold: the list in src/lib/guide-wiki.ts. */
export type GuideBlock = KitGuideBlock;

/** Site-specific names, kept in one place so the prose never hardcodes them. */
export const SITE = {
  contactName: 'Nathan',
  raceName: 'Stone Steps 50K',
};

/** The sections of the guide, in the order the contents list them. */
export const GUIDE_CATEGORIES = [
  'Start here',
  'Race week',
  "This year's race",
  'Results and runners',
  'Pages and pictures',
  'The race year',
  'Undo and fix',
  'Upkeep',
] as const;
export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];

export interface Guide {
  slug: string;
  category: GuideCategory;
  title: string;
  icon: string;
  lead: string;
  diy: DiyLevel;
  /** The day somebody last followed this page in the Studio, "2026-12-19". */
  checked?: string;
  /** A second level inside the section, for a section too long for one list. */
  group?: string;
  /** Slugs this guide used to have, or of guides joined into it: their links open this one. */
  was?: string[];
  /** How long the job takes: "About 5 minutes". */
  takes?: string;
  /** What it costs, when money could come into it: "Free". */
  cost?: string;
  /** Things to have ready before starting. */
  ready?: string[];
  body: GuideBlock[];
}

/** The day this whole set was last checked against the Studio. */
const CHECKED = '2026-12-19';
const HELPER = SITE.contactName;

export const guides: Guide[] = [
  // ── Start here ─────────────────────────────────────────────────────────────
  {
    slug: 'start-here',
    category: 'Start here',
    title: 'Start here: how this all works',
    icon: 'info',
    lead: 'Two minutes that make everything else make sense.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'This is the **Studio**: the private place where the race website is edited. The **website** is what runners see. You change things here, press `Publish`, and they show on the website a few minutes later.',
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'You cannot break the website by looking around.',
        text: 'Nothing changes for runners until you press `Publish`. What you type is saved by itself as a private draft, so you can stop halfway and come back tomorrow.',
      },
      { kind: 'h', text: 'How a change reaches the website' },
      {
        kind: 'steps',
        items: [
          'Open what you want to change from the green menu on the left. On a phone, tap `Menu` first.',
          {
            text: 'Change the boxes.',
            see: 'a pill at the top that says `Changes`: saved, but only you can see it.',
          },
          'Press `Publish`, at the top right.',
          'Give it a few minutes. The line at the top right says when it is done.',
        ],
      },
      { kind: 'h', text: 'What is in the menu' },
      {
        kind: 'table',
        head: ['Part of the menu', 'What is there'],
        rows: [
          [
            "`This year's race`",
            'What changes every year: the date, the prices, the schedule, the sponsors, the notices.',
          ],
          ['`Results`', 'Every finisher, every year. They come in from RunSignUp by themselves.'],
          ['`The website`', 'The pages, the menus and files to download.'],
          ['`Upkeep`', 'The Checkup and the Trash. It starts closed; click it to open it.'],
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Not sure? Leave it and ask.',
        text: `Nothing in here is urgent enough to guess at. If no guide covers it, ask ${HELPER}.`,
      },
      { kind: 'seealso', items: ['find-your-way', 'publish-a-change', 'home-page'] },
    ],
  },
  {
    slug: 'home-page',
    category: 'Start here',
    title: 'What Home shows you',
    icon: 'home',
    lead: 'Home opens first every time. Here is what each card is for.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Home'], link: { tool: 'home' } },
      {
        kind: 'p',
        text: 'Home changes nothing by itself. Everything on it takes you to the thing it names.',
      },
      { kind: 'shot', key: 'home-sign' },
      {
        kind: 'p',
        text: 'The **green sign** says where the race year stands and what comes next, with four jobs for the season along the bottom. Click the date on the bib to open the race itself.',
      },
      {
        kind: 'table',
        head: ['Card', 'What it tells you'],
        rows: [
          [
            '`Race checklist`',
            'What should be true whenever a runner looks. Most lines tick themselves.',
          ],
          [
            '`Needs you`',
            'New messages, changes you have not published, and things the Checkup found.',
          ],
          ['`Your website`', 'Whether your last change is on the website yet.'],
          [
            '`Race results`',
            'When results last came in from RunSignUp, and a button to [fetch them now](guide:fetch-the-results).',
          ],
          ['`Coming up`', 'Pages set to publish by themselves, soonest first.'],
          ['`Recent edits`', 'The last things anyone changed. Click one to open it again.'],
          ['**Your pages**', 'Every page and list you can change, one click each.'],
        ],
      },
      {
        kind: 'fold',
        title: 'Which lines of the checklist are mine to tick?',
        body: [
          {
            kind: 'p',
            text: 'Any line that does not say it was checked for you. `RunSignUp matches the website` is always one: the website cannot see inside RunSignUp, so only you can compare the two. The list starts fresh every Monday.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'It says visitor numbers are not switched on yet',
        body: [
          {
            kind: 'p',
            text: `They need connecting once. Ask ${HELPER}; after that the card fills in by itself.`,
          },
        ],
      },
      { kind: 'seealso', items: ['find-your-way', 'website-status', 'quiet-months'] },
    ],
  },
  {
    slug: 'find-your-way',
    category: 'Start here',
    title: 'Find anything',
    icon: 'search',
    lead: 'The search box opens any page, runner or job by name.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Click `Search or jump to…` at the top. On a keyboard, press **Ctrl K** (Command K on a Mac).',
          'Type part of a name: a runner, a sponsor, **schedule**, **fees**.',
          'Press Enter to open the first one, or click another.',
        ],
      },
      { kind: 'h', text: 'The rest of the bar along the top' },
      {
        kind: 'bullets',
        items: [
          '`New` makes a race notice, a sponsor, a download or a page.',
          'The bell holds news: a message that came in, or your change going live.',
          'The round button with your initials holds `Appearance` (light or dark) and `Sign out`.',
          'Under the bar, a small line says whether the website has your latest changes. See [Is my change on the website yet?](guide:website-status)',
        ],
      },
      {
        kind: 'fold',
        title: 'Make more room on the screen',
        body: [
          {
            kind: 'p',
            text: 'Click `Collapse menu` at the foot of the menu. Click it again to bring the words back. `Keyboard shortcuts`, just below it, lists the rest.',
          },
        ],
      },
      { kind: 'seealso', items: ['start-here', 'work-in-a-list', 'help-panel'] },
    ],
  },
  {
    slug: 'structure-and-presentation',
    category: 'Start here',
    title: 'Lists or Live preview: two ways in',
    icon: 'arrow',
    lead: 'Both edit the same thing. Pick whichever suits the job.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'table',
        head: ['Use', 'When'],
        rows: [
          [
            'The lists in the menu',
            'You know the name of the thing: the race date, the fees, a sponsor. `Content` shows every list on one screen.',
          ],
          ['`Live preview`', 'You can see the sentence you want to fix on the real page.'],
        ],
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'You cannot get them out of step.',
        text: 'There is one copy of everything. A change made in one is already made in the other, and `Publish` means the same in both.',
      },
      { kind: 'h', text: 'What Edit mode does' },
      {
        kind: 'p',
        text: 'In `Live preview`, with `Edit mode` on, clicking something opens its boxes. With it off, the page works like the website: links go where they go. Turn it off to check a button.',
      },
      { kind: 'h', text: 'What you are looking at' },
      {
        kind: 'p',
        text: 'The preview includes changes you have not published. It shows what the website **will** look like. To see what runners see now, click `Open on the website`.',
      },
      {
        kind: 'fold',
        title: 'I cannot find something in Live preview',
        fix: true,
        body: [
          {
            kind: 'p',
            text: 'Its list only has pages. Results, runners, sponsors, the schedule and the fees are not pages. Look for them in the menu, or use [the search box](guide:find-your-way).',
          },
        ],
      },
      { kind: 'seealso', items: ['edit-a-page', 'find-your-way'] },
    ],
  },
  {
    slug: 'publish-a-change',
    category: 'Start here',
    title: 'Publish a change',
    icon: 'check',
    lead: 'One button at the top right, and a quick look before you press it.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'shot', key: 'editor-top' },
      {
        kind: 'steps',
        items: [
          'Look at the pill at the top. `Changes` means something is waiting to go out.',
          'Click `Ready to publish`, in the row of small icons above it. A list opens: what is done, and what is worth fixing. `Show me` jumps to the box it means.',
          {
            text: 'Press `Publish`.',
            see: 'a note that says `Published. Updating the website...`, then `Live on the website`.',
          },
        ],
      },
      { kind: 'h', text: 'What the pills mean' },
      {
        kind: 'table',
        head: ['The pill says', 'What it means'],
        rows: [
          ['`Live`', 'On the website, with nothing waiting.'],
          ['`Changes`', 'On the website, but your newest changes are not.'],
          ['`Draft`', 'Never published. Runners cannot see it.'],
          ['`Scheduled`', 'A page that publishes itself at the time you set.'],
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I cannot press Publish',
        body: [
          {
            kind: 'p',
            text: 'If it says `Up to date on the website`, there is nothing waiting. If it says `Not ready to publish yet`, a box still needs something: look down the page for a red note and fix that box.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'There is another Publish button at the bottom',
        body: [
          {
            kind: 'p',
            text: 'It does the same thing. The three dots beside it hold the less common jobs, like `Discard changes` and `Move to Trash`.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Publish a page later, by itself',
        body: [
          {
            kind: 'steps',
            items: [
              'Open the page and click its `Publishing` tab.',
              'Under `Publish automatically at`, pick the day and time.',
              'Leave it there. Do not press `Publish`, which would publish it now.',
            ],
          },
          {
            kind: 'p',
            text: 'It goes out within about half an hour of that time. To call it off, empty the box before then. Only pages can do this.',
          },
        ],
      },
      { kind: 'seealso', items: ['website-status', 'change-not-showing', 'undo-earlier'] },
    ],
  },
  {
    slug: 'website-status',
    category: 'Start here',
    title: 'Is my change on the website yet?',
    icon: 'clock',
    lead: 'The small line at the top right answers this, wherever you are in the Studio.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'table',
        head: ['It says', 'What it means'],
        rows: [
          ['`Website up to date`', 'Everything you have published is on the website.'],
          [
            '`Updating the website, about 3 minutes`',
            'You published something and the website is being rebuilt. You do not need to wait for it.',
          ],
          [
            '`The website update is taking longer than usual`',
            'It has been a while. Your change is safe. Click `Details` to see more.',
          ],
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'Why it is not instant',
        text: 'The website is built ahead of time so that it opens fast, even with one bar of signal in the forest. Each time you publish, it is built again.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'The line is red and says the last update did not go through',
        body: [
          {
            kind: 'steps',
            items: [
              'Press `Try again` once.',
              `If it comes back red, leave it with ${HELPER}, who gets an email about it straight away.`,
            ],
          },
          {
            kind: 'p',
            text: 'The website is still up, showing the version from before. What you published is safe.',
          },
        ],
      },
      { kind: 'seealso', items: ['publish-a-change', 'change-not-showing'] },
    ],
  },
  {
    slug: 'help-panel',
    category: 'Start here',
    title: 'Get help while you edit',
    icon: 'bulb',
    lead: 'The right guide, open beside the boxes you are typing in.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Open anything for editing.',
          'In the row of small icons at its top right, click the question mark, `Help for this page`.',
          {
            text: 'Read it beside your work.',
            see: '`Worth a look`, with things on this page to check, and `How to`, with the guides that go with it.',
          },
          'Close it with the cross. It never changes anything.',
        ],
      },
      {
        kind: 'p',
        text: 'Some boxes also have a small `How to` button after their description. It opens the guide at the part about that box.',
      },
      {
        kind: 'fold',
        title: 'I cannot see the question mark',
        body: [
          {
            kind: 'p',
            text: 'On a narrow screen the icons fold into the menu with three dots in the same place. `Help for this page` is in there.',
          },
        ],
      },
      { kind: 'seealso', items: ['publish-a-change', 'edit-a-page'] },
    ],
  },

  // ── Race week ──────────────────────────────────────────────────────────────
  {
    slug: 'race-week',
    category: 'Race week',
    title: 'Race week, day by day',
    icon: 'times',
    lead: 'What to do a week out, on race morning and in the days after.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'All of this works from your phone, and each change is on the website in a few minutes.',
      },
      { kind: 'h', text: 'A week out' },
      {
        kind: 'checklist',
        items: [
          'Put up a notice with what people ask most, like bib pickup or parking: `Quick update`, then `Put up a race-week notice`.',
          'Open `Race-day schedule` and check every time.',
          'Read `Messages` for questions from the contact form.',
        ],
      },
      { kind: 'h', text: 'Race morning' },
      {
        kind: 'table',
        head: ['What happened', 'In Quick update, press'],
        rows: [
          [
            'A delay, a closed trail, bad weather',
            '`Urgent: a change on race day`. A red line on every page. It comes down by itself two days later.',
          ],
          [
            'The start time or the parking moved',
            '`Change the start time or parking`. It changes the race page itself, so the countdown follows.',
          ],
        ],
      },
      { kind: 'h', text: 'The days after' },
      {
        kind: 'checklist',
        items: [
          'Open `Results` and see that this year is there. Results come in overnight.',
          'Press `Tell runners the results are in`, in `Quick update`.',
          'Look for an early starter near the front, and [mark them as a trekker](guide:mark-a-trekker) if the timer did not.',
          'Open `Race notices` and switch off anything left over.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'A few minutes, not a few seconds.',
        text: 'If it cannot wait, tell people at the start line too.',
      },
      { kind: 'seealso', items: ['quick-update', 'race-notices', 'results-after-race-day'] },
    ],
  },
  {
    slug: 'quick-update',
    category: 'Race week',
    title: 'Make a change from your phone',
    icon: 'bolt',
    lead: 'Quick update has the jobs of the season, each a few taps.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About a minute',
    body: [
      { kind: 'path', items: ['Quick update'], link: { tool: 'quick-update' } },
      {
        kind: 'steps',
        items: [
          'Tap `Menu`, then `Quick update`.',
          'Tap the job.',
          'Fill in the boxes. Some are filled in already; change only what needs it.',
          'Tap the button at the bottom. It is published straight away.',
        ],
      },
      { kind: 'shot', key: 'quick-update-tiles' },
      { kind: 'h', text: 'Which job shows when' },
      {
        kind: 'table',
        head: ['Time of year', 'Jobs'],
        rows: [
          ['December to July', '`Registration is open`'],
          ['Mid-August to October', '`Ask for volunteers`'],
          [
            'Race week',
            '`Put up a race-week notice`, `Urgent: a change on race day`, `Change the start time or parking`',
          ],
          [
            'After the race, to mid-December',
            '`Tell runners the results are in`, `Mark a trekker`, `Look at the results`',
          ],
          ['All year', '`Add a sponsor`, `Read your messages`'],
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'The job I want is not in Quick update',
        body: [
          {
            kind: 'p',
            text: 'It is out of season. You can still do it from the menu: notices are under `Race notices`, the start time and parking under `Race day`.',
          },
        ],
      },
      { kind: 'seealso', items: ['race-week', 'race-notices', 'studio-on-your-phone'] },
    ],
  },
  {
    slug: 'race-notices',
    category: 'Race week',
    title: 'Change or take down a race notice',
    icon: 'notice',
    lead: 'The line across the top of every page.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Race notices'], link: { pane: 'announcement' } },
      {
        kind: 'steps',
        items: [
          'Open `Race notices` and click the notice.',
          'Change the `Message`, or switch `Enabled` off to take it down.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'To put up a new one, press `New race notice` there, or use [Quick update](guide:quick-update).',
      },
      { kind: 'h', text: 'Only one shows at a time' },
      {
        kind: 'p',
        text: 'The red (urgent) one first, then a highlighted one, then whichever ends soonest. So a short race-week notice can sit on top of a month-long one, and the longer one comes back afterwards.',
      },
      {
        kind: 'p',
        text: 'The tabs above the list say where each one stands: `Showing`, `Waiting`, `Ended` or `Switched off`.',
      },
      { kind: 'h', text: 'When it comes down' },
      {
        kind: 'p',
        text: 'At the first website update after the time in `Hide after (optional)`, not on the minute. If it must go now, switch `Enabled` off and publish. That starts an update.',
      },
      { kind: 'h', text: 'Showing it later' },
      {
        kind: 'p',
        text: '`Show from (optional)` holds a notice back, but it too waits for the first update after that time. For the day registration opens, it is simpler to put the notice up that morning.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'My notice is not showing',
        body: [
          {
            kind: 'steps',
            items: [
              'Check that `Enabled` is on, and that the notice is published.',
              'Look at the `Showing` tab. If another notice is there too, that one may be going first.',
              'Check `Show from (optional)`. If that time has only just passed, the notice waits for the next website update.',
            ],
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Do old notices need tidying?',
        body: [
          {
            kind: 'p',
            text: 'No. One that has ended does no harm. When the list gets long, tick the old ones and press `Move to Trash`.',
          },
        ],
      },
      { kind: 'seealso', items: ['quick-update', 'race-week', 'work-in-a-list'] },
    ],
  },
  {
    slug: 'messages',
    category: 'Race week',
    title: 'Read messages from the website',
    icon: 'mail',
    lead: 'Everything runners send through the contact form, in one list.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Messages'], link: { tool: 'messages' } },
      {
        kind: 'p',
        text: 'Each message lands here as well as in the race inbox, newest first. Click a name to read it, and mark it once you have dealt with it so nobody answers twice.',
      },
      {
        kind: 'table',
        head: ['Mark', 'What it means'],
        rows: [
          ['`New`', 'Nobody has dealt with it yet.'],
          [
            '`Needs a person`',
            'Somebody has to answer it. A message whose email did not go out starts here.',
          ],
          ['`Replied`', 'Answered.'],
          ['`Spam`', 'Junk. Leave it there.'],
        ],
      },
      {
        kind: 'fold',
        title: 'It says forms are not set up yet',
        body: [{ kind: 'p', text: `Ask ${HELPER}.` }],
      },
      { kind: 'seealso', items: ['race-week', 'a-runner-asks-to-be-removed'] },
    ],
  },

  // ── This year's race ───────────────────────────────────────────────────────
  {
    slug: 'registration-opens',
    category: "This year's race",
    title: 'The day registration opens',
    icon: 'service',
    lead: 'Make the website say what RunSignUp says, then tell people.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 15 minutes',
    ready: [
      "This year's RunSignUp page, open for sign-ups",
      'The prices, with the day each one ends',
      'The cap on each distance',
    ],
    body: [
      { kind: 'h', text: 'The Register link' },
      { kind: 'path', items: ['Race day', 'Links'], link: { doc: 'race', field: 'registerUrl' } },
      {
        kind: 'steps',
        items: [
          'Open `Race day` and paste the RunSignUp sign-up page into `Register (RunSignUp)`.',
          "Check that the `Race day` box and `Which edition is this?` are this year's. See [Change the race date](guide:change-the-race-date).",
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'The 50K and the 27K' },
      {
        kind: 'path',
        items: ['Distances and fees'],
        link: { pane: 'this-years-race;orderable-distance' },
      },
      { kind: 'p', text: 'Do this for each distance:' },
      {
        kind: 'steps',
        items: [
          'Open the distance and check `Entry fee tiers` and `Entry cap` against RunSignUp. They should match to the dollar.',
          'Put the new number in `RunSignUp event id (current year)`. It is the eventId in the address bar of that RunSignUp event, and it changes every year.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Do not skip the event id.',
        text: "An old number sends runners to last year's closed event.",
      },
      { kind: 'h', text: 'Tell people' },
      {
        kind: 'steps',
        items: [
          'Open `Quick update` and press `Registration is open`.',
          'The words are written already. Change them if you like, and pick the last day to show it.',
          'Leave the link empty. It uses the Register link you just saved.',
          'Press the button at the bottom.',
        ],
      },
      {
        kind: 'p',
        text: 'On Home, `The Register link is on the website` ticks itself. Tick `RunSignUp matches the website` once you have compared the two.',
      },
      { kind: 'seealso', items: ['entry-fees', 'change-the-race-date', 'yearly-checklist'] },
    ],
  },
  {
    slug: 'change-the-race-date',
    category: "This year's race",
    title: 'Change the race date',
    icon: 'calendar',
    lead: 'One box moves the countdown, the footer and what Google shows.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes',
    body: [
      { kind: 'path', items: ['Race day'], link: { doc: 'race', field: 'raceDate' } },
      { kind: 'h', text: 'What to change' },
      {
        kind: 'steps',
        items: [
          'Set the `Race day` box to the new date and start time.',
          'For a new year, put the number in `Which edition is this?` up by one.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'fold',
        title: 'Which running is it?',
        body: [
          {
            kind: 'p',
            text: 'The box holds the number the website is using now. `New race year` in the menu says it too, and asks whether it still fits the date.',
          },
        ],
      },
      { kind: 'h', text: 'What moves with it' },
      {
        kind: 'bullets',
        items: [
          'The countdown on the home page.',
          'The "Next running" band at the foot of every page.',
          'The date Google shows.',
          'From the second box, which running it is, wherever the website says so.',
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'The Next running band has gone from the website',
        body: [
          {
            kind: 'p',
            text: 'It hides itself once the race date has passed, so the website never advertises a race that has happened. Put in the new date and it comes back.',
          },
        ],
      },
      { kind: 'seealso', items: ['yearly-checklist', 'registration-opens', 'hours-and-address'] },
    ],
  },
  {
    slug: 'entry-fees',
    category: "This year's race",
    title: 'Change the entry fees or the cap',
    icon: 'tag',
    lead: 'The prices and the number of places printed on each ticket.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Distances and fees'],
        link: { pane: 'this-years-race;orderable-distance' },
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'This does not change what RunSignUp charges.',
        text: 'It changes what the website says. Change both, or the website advertises a price the checkout does not honor.',
      },
      { kind: 'h', text: 'The prices' },
      {
        kind: 'steps',
        items: [
          'Open `Distances and fees`, then the 50K or the 27K.',
          'Under `Entry fee tiers`, click a row to change its label, its amount or the day it ends. `Add` makes another.',
          'Press `Publish`.',
          'Do the same for the other distance. Each has its own prices.',
        ],
      },
      { kind: 'h', text: 'When a price goes up' },
      {
        kind: 'p',
        text: 'There is nothing to do on the day. The ticket prints every price with its dates, so set them all once, when registration opens.',
      },
      { kind: 'h', text: 'The entry caps' },
      {
        kind: 'p',
        text: 'Further down the same screen, change `Entry cap` and publish. It prints on the ticket beside the start time.',
      },
      { kind: 'seealso', items: ['registration-opens', 'race-day-schedule'] },
    ],
  },
  {
    slug: 'race-day-schedule',
    category: "This year's race",
    title: 'Change the race-day schedule',
    icon: 'clock',
    lead: 'What happens when on race morning, from packet pickup to the course closing.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Race-day schedule'],
        link: { pane: 'this-years-race;orderable-scheduleItem' },
      },
      { kind: 'h', text: 'Change a line' },
      {
        kind: 'steps',
        items: [
          'Open `Race-day schedule` and click the line.',
          'Change `What happens`, `Time` or `Detail`.',
          'If you know it is right, switch on `Confirmed by the race director`.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Add, move or remove one' },
      { kind: 'shot', key: 'schedule-list' },
      {
        kind: 'bullets',
        items: [
          '**Add:** click the plus at the top right of the list.',
          '**Move:** drag a line by the dots at its left. The website uses the same order.',
          '**Remove:** open it, click the three dots at the bottom right, and choose `Move to Trash`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'Each start time is in two places.',
        text: 'The ticket has its own `Start time`, under `Distances and fees`. If a start moves, change it there too.',
      },
      { kind: 'seealso', items: ['the-not-confirmed-marker', 'race-week', 'entry-fees'] },
    ],
  },
  {
    slug: 'sponsors',
    category: "This year's race",
    title: 'Add or remove a sponsor',
    icon: 'heart',
    lead: 'The row of patches near the bottom of the home page.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Sponsors'], link: { pane: 'this-years-race;orderable-sponsor' } },
      { kind: 'h', text: 'Add one' },
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Sponsor`.',
          'Type the `Name` the way they write it, and their `Website`.',
          'Put their `Logo` in. A PNG with a see-through background looks best.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'No logo yet? Publish anyway. They show as a patch with their name, which looks as if it was meant. On your phone, `Quick update` has `Add a sponsor` for just the name and website.',
      },
      { kind: 'h', text: 'Change the order' },
      { kind: 'p', text: 'Open `Sponsors` and drag one by the dots at its left.' },
      { kind: 'h', text: 'Remove one' },
      {
        kind: 'p',
        text: 'Open it, click the three dots at the bottom right, and choose `Move to Trash`. If they may be back next year, choose `Take off the website` instead, which keeps the logo.',
      },
      { kind: 'seealso', items: ['bring-it-back', 'page-templates'] },
    ],
  },
  {
    slug: 'ask-for-volunteers',
    category: "This year's race",
    title: 'Ask for volunteers',
    icon: 'people',
    lead: 'A line on every page for a few weeks, and a page of its own if you want one.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'The quick way: a notice' },
      {
        kind: 'steps',
        items: [
          'Open `Quick update` and press `Ask for volunteers`. It is there from mid-August to the end of October.',
          'The words are written already. Paste the RunSignUp volunteer page into `Volunteer sign-up link`.',
          'Pick the last day to show it, and press the button at the bottom.',
        ],
      },
      { kind: 'h', text: 'The fuller way: a volunteer page' },
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Page`.',
          'Pick `Volunteer call`. It has the jobs, the shifts and the sign-up button.',
          'Under `Web address`, click `Generate`.',
          'Replace every line that starts with **Example:** and put your sign-up link on the button.',
          "Press `Publish`, then put the page's address in the notice, like **/volunteers/**.",
        ],
      },
      {
        kind: 'fold',
        title: 'My volunteer notice disappeared in race week',
        body: [
          {
            kind: 'p',
            text: 'Only one notice shows at a time, and the one that ends sooner goes first. It comes back when the race-week one ends. See [Only one shows at a time](guide:race-notices#Only one shows at a time).',
          },
        ],
      },
      { kind: 'seealso', items: ['page-templates', 'race-notices'] },
    ],
  },
  {
    slug: 'course-features',
    category: "This year's race",
    title: 'Change the notes about the course',
    icon: 'place',
    lead: 'The short notes about the trail, on the home page and the course page.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Course features'],
        link: { pane: 'this-years-race;orderable-courseFeature' },
      },
      {
        kind: 'steps',
        items: [
          'Open `Course features` and click a note, or the plus at the top right for a new one.',
          'Change the `Title` and the `Body`. Two or three sentences is plenty.',
          'If you have checked it on the course, switch on `Confirmed by the race director`.',
          'Press `Publish`. It changes on both pages.',
        ],
      },
      { kind: 'p', text: 'Drag a note by the dots at its left to change the order.' },
      {
        kind: 'fold',
        title: 'The map or the elevation chart is wrong',
        body: [
          {
            kind: 'p',
            text: `Those come from a measured GPS track, not from these notes. Send ${HELPER} the new track.`,
          },
        ],
      },
      { kind: 'seealso', items: ['the-not-confirmed-marker', 'edit-a-page'] },
    ],
  },
  {
    slug: 'hours-and-address',
    category: "This year's race",
    title: 'Change where the race starts',
    icon: 'pin',
    lead: 'Type the address once. The footer, the directions and Google all follow.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Race day', 'Where'], link: { doc: 'race', field: 'streetAddress' } },
      {
        kind: 'steps',
        items: [
          'Open `Race day` and find `Street address`.',
          'Change it. Check `Venue`, `Start and finish area` and `Parking` while you are there.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'fold',
        title: 'Next year is not settled yet',
        body: [
          {
            kind: 'p',
            text: 'Switch off `Confirmed by the race director` on the same screen and publish. The website keeps the address and the prices out of what it tells Google until you switch it back on.',
          },
        ],
      },
      { kind: 'seealso', items: ['change-the-race-date', 'the-not-confirmed-marker'] },
    ],
  },
  {
    slug: 'the-not-confirmed-marker',
    category: "This year's race",
    title: 'Clear a "Not confirmed" marker',
    icon: 'check',
    lead: 'Some things on the website say they are not confirmed. Only you can clear that.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'How to clear it' },
      {
        kind: 'steps',
        items: [
          'Open the thing with the marker: a line in `Race-day schedule`, a distance, or a note in `Course features`.',
          'Read what it says. If it is wrong, fix the words first.',
          'Switch on `Confirmed by the race director`.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Only if you really know.',
        text: 'Runners trust anything without a marker. Switching it on for something you are not sure of turns "we are not sure" into "the race says so".',
      },
      { kind: 'h', text: 'Find them all' },
      {
        kind: 'p',
        text: 'In the lists, a line that is not confirmed says **NOT CONFIRMED** under its name. The `Checkup` lists them too, and so does `New race year`.',
      },
      {
        kind: 'fold',
        title: 'Why the marker is there',
        body: [
          {
            kind: 'p',
            text: 'Some details came from the best information anybody had, and the race has never published them: packet pickup, the awards and the briefing, for example. The website says so, so that a runner knows to ask.',
          },
        ],
      },
      { kind: 'seealso', items: ['race-day-schedule', 'course-features', 'checkup'] },
    ],
  },

  // ── Results and runners ────────────────────────────────────────────────────
  {
    slug: 'results-after-race-day',
    category: 'Results and runners',
    title: 'What happens after race day',
    icon: 'list',
    lead: 'The results arrive on their own. There is nothing to upload.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'Your timer posts the results on RunSignUp. The website looks there every day in October and November, and every Monday the rest of the year, and takes in anything new or corrected.',
      },
      { kind: 'h', text: 'What appears by itself' },
      {
        kind: 'bullets',
        items: [
          'The new year in the results archive, with every finisher in both distances.',
          "Each runner's own page, with their whole history at this race.",
          'The course records, the age groups and the top tens, worked out again.',
        ],
      },
      { kind: 'h', text: 'The one thing worth checking' },
      {
        kind: 'p',
        text: 'Early starters, the **trekkers**, cannot win an award or set a record. The timer lists them and the website marks them. Look at the top few in each distance, and if one was missed, [mark them](guide:mark-a-trekker).',
      },
      {
        kind: 'fold',
        fix: true,
        title: "This year's results are not on the website",
        body: [
          {
            kind: 'steps',
            items: [
              'Check that they are on RunSignUp. Until the timer posts them there, there is nothing to take in.',
              '[Fetch them now](guide:fetch-the-results) from Home.',
              `Still nothing the next day? Ask ${HELPER}.`,
            ],
          },
        ],
      },
      {
        kind: 'fold',
        title: 'A record looks wrong',
        body: [
          {
            kind: 'p',
            text: 'Records are worked out from the finishing times, so a wrong record means a wrong result. It is usually a trekker who was not marked, or a time the timer has since corrected.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Some old years are missing',
        body: [
          {
            kind: 'p',
            text: 'The 27K before 2015 was timed by a company that no longer exists, and no copy has turned up. The results page says so. If you ever find one, on an old drive or in an email, it can go straight in.',
          },
        ],
      },
      { kind: 'seealso', items: ['fetch-the-results', 'mark-a-trekker', 'fix-a-runners-name'] },
    ],
  },
  {
    slug: 'fetch-the-results',
    category: 'Results and runners',
    title: 'Fetch the latest results now',
    icon: 'sync',
    lead: 'For when the timer has fixed something and you do not want to wait.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes, and you do not have to stay',
    body: [
      { kind: 'path', items: ['Home', 'Race results'], link: { tool: 'home' } },
      {
        kind: 'steps',
        items: [
          'Check that the correction is on RunSignUp.',
          'On Home, find the `Race results` card and press `Fetch the latest results`.',
          'Carry on with something else. The card says when it is done.',
        ],
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'It is safe to press.',
        text: 'It takes in what is new or changed. A trekker you marked yourself stays marked.',
      },
      { kind: 'seealso', items: ['results-after-race-day', 'mark-a-trekker'] },
    ],
  },
  {
    slug: 'mark-a-trekker',
    category: 'Results and runners',
    title: 'Mark a trekker',
    icon: 'value',
    lead: 'An early starter keeps their time and stays out of the records.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'You only need this when the timer missed somebody, or for a year before 2026, when RunSignUp did not say who started early.',
      },
      { kind: 'h', text: "This year's race" },
      {
        kind: 'p',
        text: 'In the weeks after the race, open `Quick update` and press `Mark a trekker`. Pick the runner, switch it on and press `Save`.',
      },
      { kind: 'h', text: 'Any year' },
      {
        kind: 'path',
        items: ['Results', 'Results by year'],
        link: { pane: 'results-and-records;results' },
      },
      {
        kind: 'steps',
        items: [
          'Open `Results`, then `Results by year`.',
          'Pick the year, then the distance. The fastest are first.',
          "Click the runner's result.",
          'Switch on `Ran as a trekker`.',
          'Press `Publish`. The records are worked out again at the next website update.',
        ],
      },
      {
        kind: 'fold',
        title: 'Will the next import undo it?',
        body: [
          {
            kind: 'p',
            text: 'No. Results keep coming in from RunSignUp, but a mark you made by hand is kept.',
          },
        ],
      },
      { kind: 'seealso', items: ['results-after-race-day', 'quick-update'] },
    ],
  },
  {
    slug: 'fix-a-runners-name',
    category: 'Results and runners',
    title: "Fix a runner's name",
    icon: 'edit',
    lead: 'Change it once and every year they ran changes with it.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About a minute',
    body: [
      { kind: 'path', items: ['Runners'], link: { pane: 'results-and-records;athlete' } },
      {
        kind: 'steps',
        items: [
          'Click `Search or jump to…` at the top and type part of the name.',
          'Open the runner.',
          'Correct the `Name`.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'The same runner is in the list twice',
        body: [
          {
            kind: 'p',
            text: `Do not rename one to match the other. That leaves two people with the same name and half a history each. Send both names to ${HELPER}, who can join them into one.`,
          },
        ],
      },
      { kind: 'seealso', items: ['a-runner-asks-to-be-removed', 'find-your-way'] },
    ],
  },
  {
    slug: 'a-runner-asks-to-be-removed',
    category: 'Results and runners',
    title: 'A runner asks to be taken off the site',
    icon: 'people',
    lead: 'The answer should be yes. Here is how to make it stick.',
    diy: 'ask',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Write back and say you will take care of it.',
          `Send the runner's name to ${HELPER}.`,
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Do not delete them yourself.',
        text: `Results come in from RunSignUp again and again, so a runner you delete today is back at the next import. ${HELPER} has to tell the import to leave them out as well.`,
      },
      {
        kind: 'fold',
        title: 'What to know before you answer',
        body: [
          {
            kind: 'bullets',
            items: [
              "A runner's own page is already kept out of Google, so it is worth asking what they saw and where.",
              'The same result is still on RunSignUp, where the race published it. They would need to ask there too.',
            ],
          },
        ],
      },
      { kind: 'seealso', items: ['messages', 'fix-a-runners-name'] },
    ],
  },

  // ── Pages and pictures ─────────────────────────────────────────────────────
  {
    slug: 'edit-a-page',
    category: 'Pages and pictures',
    title: 'Change the words on a page',
    icon: 'document',
    lead: 'Click the words on the real page, type, and publish.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Live preview'], link: { tool: 'presentation' } },
      {
        kind: 'steps',
        items: [
          'Open `Live preview` in the menu.',
          'Click `All pages` and pick the page. It opens with your unpublished changes on it.',
          'Turn on `Edit mode`, above the page.',
          'Click the words you want to change. The box that holds them opens beside the page.',
          'Type. The page changes as you go.',
          'Press `Publish`.',
        ],
      },
      { kind: 'p', text: 'See it the way most runners will: switch to `Phone`, above the page.' },
      { kind: 'h', text: 'Without the preview' },
      {
        kind: 'p',
        text: 'Open `Pages` and click the page. Click a section in its list and the boxes open in a window, with arrows at the top to go to the next section.',
      },
      { kind: 'h', text: 'One rule about the words' },
      {
        kind: 'p',
        text: 'No long dashes in the middle of a sentence. Use a comma, or start a new sentence. They slip in when you paste from an email.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I click words in the preview and nothing opens',
        body: [
          {
            kind: 'p',
            text: 'Check that `Edit mode` is on. If the page looks stuck, press the round arrow, `Reload the preview`. Dates, prices, times and results are not typed on the page: change those from the menu.',
          },
        ],
      },
      { kind: 'seealso', items: ['add-a-section', 'change-a-photo', 'publish-a-change'] },
    ],
  },
  {
    slug: 'add-a-section',
    category: 'Pages and pictures',
    title: 'Add, move or remove a section',
    icon: 'blocks',
    lead: 'A page is a stack of sections. Change them and their order any time.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Add one' },
      {
        kind: 'steps',
        items: [
          'Open the page and go to its list of sections.',
          'Click `Add a section`, at the end of the list. To put it between two others, point at the gap and click `Add a section here`.',
          'A window shows a picture of every kind. Pick one, or type in its search box: **photos**, **schedule**, **map**.',
          'Fill it in, then press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Move, copy or remove one' },
      {
        kind: 'bullets',
        items: [
          '**Move:** drag it by the dots at its left, or use its arrows, `Move up` and `Move down`.',
          '**Copy:** click the three dots on it and choose `Duplicate`.',
          '**Remove:** click the three dots and choose `Remove`.',
        ],
      },
      { kind: 'h', text: 'Do it beside the real page' },
      {
        kind: 'p',
        text: 'In `Live preview`, open the page and click `This page`. The same list sits beside the page, with the same buttons.',
      },
      {
        kind: 'fold',
        title: 'Take a section to another page',
        body: [
          {
            kind: 'p',
            text: 'On the section, click the three dots and `Copy`. On the other page, click the three dots at the top of its list of sections and choose `Paste field`. It is added at the end.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'I cannot change the colors',
        body: [
          {
            kind: 'p',
            text: 'That is on purpose. The design picks each band from its place on the page, so two that look the same never sit together.',
          },
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I removed the wrong section',
        body: [
          {
            kind: 'p',
            text: 'Click the three dots beside the `Publish` button at the bottom right and choose `Undo last change`. It steps back one change at a time.',
          },
        ],
      },
      { kind: 'seealso', items: ['edit-a-page', 'reuse-sections'] },
    ],
  },
  {
    slug: 'change-a-photo',
    category: 'Pages and pictures',
    title: 'Change a photo',
    icon: 'image',
    lead: 'Put the new one in, then write the line that says what it shows.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Open the page and click the section with the photo.',
          'Click the three dots on the picture. `Upload` takes one from your computer or phone, and `Select` uses one you have uploaded before.',
          'Fill in `Alt text`.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'What alt text is' },
      {
        kind: 'p',
        text: 'One plain sentence saying what the photo shows, for somebody who cannot see it. It is read aloud to them, and Google reads it too. "Runners on single track through Mt. Airy Forest" is right. "IMG_4471" is not.',
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'Upload the biggest one you have.',
        text: 'The website makes every size it needs. A photo you shrank first only looks worse.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'The website cuts off part of my photo',
        body: [
          {
            kind: 'p',
            text: 'Point at the photo in its box and click the crop button, `Crop image`. Move the circle onto the part that must always show, like a face, and publish.',
          },
        ],
      },
      { kind: 'seealso', items: ['edit-a-page', 'add-a-section'] },
    ],
  },
  {
    slug: 'page-templates',
    category: 'Pages and pictures',
    title: 'Add a new page',
    icon: 'add',
    lead: 'Start from a page that is already laid out, then make it yours.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 15 minutes for a short page',
    body: [
      { kind: 'path', items: ['New', 'Page'], link: { create: 'page' } },
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Page`.',
          'Pick a starting point from the table below.',
          'Type the `Page title`.',
          'Under `Web address`, click `Generate`. Keep it short and plain.',
          'Replace the example words, and add or remove sections.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'The starting points' },
      {
        kind: 'table',
        head: ['Template', 'What you get'],
        rows: [
          ['`Race week: what to know`', 'Packet pickup, parking, the schedule and the weather.'],
          [
            '`Course notes and aid stations`',
            'The course, the aid stations, the cutoffs and the schedule.',
          ],
          ['`Volunteer call`', 'The jobs, the shifts and the sign-up button.'],
          ['`A note from the race director`', 'A short letter, signed.'],
          ['`Sponsor thank-you`', "A thank-you and the sponsors' logos."],
          ['`Race recap and photos`', 'The day in numbers, photos and the results.'],
          ['`Race history`', 'The race, year by year.'],
          ['`Save the date`', "Next year's date and the register button."],
          ['`Simple page`', 'A heading, then text. Good for most pages.'],
          ['`Blank page`', 'Nothing. You add every section.'],
        ],
      },
      {
        kind: 'p',
        text: "The schedule, the tickets and the sponsors on these pages fill themselves in from `This year's race`.",
      },
      { kind: 'h', text: 'Replace the example words' },
      {
        kind: 'p',
        text: 'Example text starts with the word **Example:**. Type over it. A section that still has some shows a yellow warning.',
      },
      { kind: 'h', text: 'Help people find it' },
      {
        kind: 'p',
        text: 'A new page is on the website once you publish it, but nothing links to it yet. [Put it in the menu](guide:menus-and-footer#Put a page in the menu), or point a button or a notice at it.',
      },
      { kind: 'seealso', items: ['add-a-section', 'menus-and-footer', 'share-a-preview'] },
    ],
  },
  {
    slug: 'reuse-sections',
    category: 'Pages and pictures',
    title: 'Use a ready-made section',
    icon: 'copy',
    lead: 'Registration is open, race week, the results are up: there is one waiting for each.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Add one to a page' },
      {
        kind: 'steps',
        items: [
          'Open the page and click `Add a section`.',
          'On the left of the window, click `Saved sections`.',
          'Find the one you want and click `Add a copy`.',
          'Replace the words that start with **Example:** and press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'There is one for registration opening, the price going up, a full race, volunteers, race week, the weather, a course change, the results, new records, photos, sponsors and the next date.',
      },
      { kind: 'h', text: 'Save one of your own' },
      {
        kind: 'steps',
        items: [
          'Open the page that has the section you like.',
          'Click the three dots beside the `Publish` button at the bottom right, and choose `Save a section as preset...`.',
          'Pick the section and give it a name you will know later.',
          'Click `Save section`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'A copy is yours to change.',
        text: 'Changing it on one page never changes the saved one, or any other page. For one that stays the same everywhere, see [Keep a section the same on every page](guide:synced-sections).',
      },
      { kind: 'seealso', items: ['synced-sections', 'add-a-section'] },
    ],
  },
  {
    slug: 'synced-sections',
    category: 'Pages and pictures',
    title: 'Keep a section the same on every page',
    icon: 'sync',
    lead: 'Change it once and every page that uses it changes.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Add one' },
      {
        kind: 'steps',
        items: [
          'Open `Content`, then `Saved sections`, and open the one you want. Fill it in and press `Publish`.',
          'Open the page it should go on and click `Add a section`.',
          'Click `Saved sections`, find it and click `Add synced`.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Change it everywhere' },
      { kind: 'path', items: ['Content', 'Saved sections'], link: { pane: 'pages;sectionPreset' } },
      {
        kind: 'p',
        text: 'Open the saved section, change it and publish. Every page that shows it follows.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'It really does change everywhere.',
        text: 'If one page needs different words, remove the synced section there and add a copy instead.',
      },
      {
        kind: 'fold',
        title: 'Add synced is grayed out',
        body: [
          {
            kind: 'p',
            text: 'The saved section has not been published yet. Open it, press `Publish`, and come back.',
          },
        ],
      },
      { kind: 'seealso', items: ['reuse-sections', 'add-a-section'] },
    ],
  },
  {
    slug: 'share-a-preview',
    category: 'Pages and pictures',
    title: 'Show someone a page before it is live',
    icon: 'play',
    lead: 'A private link to your draft that works for a few days. They need no login.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'Good for a sponsor checking their thank-you, or a volunteer checking the course notes.',
      },
      {
        kind: 'steps',
        items: [
          'Open the page.',
          'In the row of small icons at its top right, click the first one, `Share a preview`.',
          'Pick how long the link should work, from 1 to 14 days.',
          'Click `Make the link`, then `Copy`, and paste it into an email or a message.',
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'The link is shown once.',
        text: 'Copy it right away. If you lose it, make another.',
      },
      { kind: 'h', text: 'Stop a link early' },
      {
        kind: 'p',
        text: 'Open `Share a preview` on the same page. Under `Links for this page that still work`, click `Stop this link`.',
      },
      { kind: 'seealso', items: ['publish-a-change', 'page-templates'] },
    ],
  },
  {
    slug: 'downloads',
    category: 'Pages and pictures',
    title: 'Put up a file to download',
    icon: 'download',
    lead: 'A course map, the waiver, a volunteer form: anything runners should be able to keep.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Add the file' },
      { kind: 'path', items: ['Downloads'], link: { pane: 'libraryDocument' } },
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Download`.',
          'Type the `Title` people will see, and put the file in `File`. A PDF opens on every phone.',
          'If it is only good until a certain day, fill in `Take it down after (optional)`.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Show it on a page' },
      {
        kind: 'p',
        text: 'The files show wherever a page has a `Documents (downloads)` section. The first time, [add that section](guide:add-a-section#Add one) to the page you want. After that, new files appear in it by themselves, newest first.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Anything you upload is public.',
        text: 'Leave out private phone numbers, and anything not meant for everyone.',
      },
      { kind: 'seealso', items: ['add-a-section', 'bring-it-back'] },
    ],
  },
  {
    slug: 'menus-and-footer',
    category: 'Pages and pictures',
    title: 'Change the menu or the footer',
    icon: 'menu',
    lead: 'The links across the top and along the bottom of every page.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Put a page in the menu' },
      {
        kind: 'steps',
        items: [
          'Open `Live preview` and click `All pages`.',
          'Click the three dots beside the page and choose `Add to menu`.',
          {
            text: 'Open `Menus and footer` and press `Publish`.',
            see: 'your page on the website a few minutes later, at the end of the menu.',
          },
        ],
      },
      { kind: 'h', text: 'Change the words, the order or the footer' },
      {
        kind: 'path',
        items: ['Menus and footer'],
        link: { doc: 'siteSettings', field: 'navItems' },
      },
      {
        kind: 'steps',
        items: [
          'Open `Menus and footer`.',
          'For the top, use `Top menu links (optional)`. For the bottom, use `Footer link columns (optional)`.',
          'Click a row to change it, or drag it to another place. To take one out, click its three dots, then `Remove`.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Short menus work better.',
        text: 'Every link you add makes the others harder to find, most of all on a phone.',
      },
      { kind: 'seealso', items: ['page-templates', 'registration-opens'] },
    ],
  },

  // ── The race year ──────────────────────────────────────────────────────────
  {
    slug: 'yearly-checklist',
    category: 'The race year',
    title: 'Start a new race year',
    icon: 'event',
    lead: 'One screen lists everything that changes, with what is done already ticked.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About half an hour, once a year',
    body: [
      { kind: 'path', items: ['New race year'], link: { pane: 'this-years-race;race-year' } },
      {
        kind: 'steps',
        items: [
          'Open `New race year` in the menu.',
          'Go down the list. Click a line to go straight to the thing it means, then come back.',
          'Press `Check again` to see what has ticked itself.',
        ],
      },
      { kind: 'h', text: 'Why some say "Worth checking"' },
      {
        kind: 'p',
        text: 'Those are the ones only you can decide. The website cannot see what RunSignUp charges, or know whether the start times still hold, so it asks.',
      },
      { kind: 'h', text: 'When each part comes up' },
      {
        kind: 'table',
        head: ['When', 'What'],
        rows: [
          [
            'The date is settled',
            '[The race date](guide:change-the-race-date) and which running it is.',
          ],
          [
            'Registration opens',
            '[The link, the event ids, the prices and the caps](guide:registration-opens).',
          ],
          [
            'Before race day',
            '[The schedule](guide:race-day-schedule), [the sponsors](guide:sponsors) and anything [not confirmed](guide:the-not-confirmed-marker).',
          ],
          [
            'After race day',
            'A look at [the results and the trekkers](guide:results-after-race-day).',
          ],
        ],
      },
      { kind: 'seealso', items: ['quiet-months', 'registration-opens', 'race-week'] },
    ],
  },
  {
    slug: 'quiet-months',
    category: 'The race year',
    title: 'The quiet months',
    icon: 'event',
    lead: 'From December to registration day the website mostly looks after itself.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Once a week, if you like' },
      {
        kind: 'checklist',
        items: [
          'Look at Home. If nothing is under `Needs you`, you are done.',
          'Read anything new in `Messages`, and mark it `Replied` once you have answered.',
        ],
      },
      { kind: 'h', text: 'Once in the winter' },
      {
        kind: 'checklist',
        items: [
          'Go through [New race year](guide:yearly-checklist).',
          'Swap in a photo or two from the last race.',
          'Thank the sponsors, and add any new ones.',
        ],
      },
      {
        kind: 'fold',
        title: 'Why did the website update when I did nothing?',
        body: [
          {
            kind: 'p',
            text: 'It looks at RunSignUp every Monday all year, in case a late correction was posted. If it finds one, it updates itself.',
          },
        ],
      },
      { kind: 'seealso', items: ['yearly-checklist', 'messages', 'checkup'] },
    ],
  },

  // ── Undo and fix ───────────────────────────────────────────────────────────
  {
    slug: 'change-not-showing',
    category: 'Undo and fix',
    title: 'My change is not on the website',
    icon: 'activity',
    lead: 'Nearly always it is still on its way, or it was never published.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Look at the line at the top right. If it says `Updating the website, about 3 minutes`, give it that long.',
          'If it says `Website up to date`, open the page on the website and reload it.',
          'Still the old words? Open the thing you changed. If its pill says `Changes` or `Draft`, press `Publish`.',
          `Published, and ten minutes have gone by? Ask ${HELPER}. Nothing you published is lost.`,
        ],
      },
      {
        kind: 'fold',
        title: 'It is published, but somewhere else still says the old thing',
        body: [
          {
            kind: 'p',
            text: 'A few facts are kept in two places on purpose. A start time is in `Race-day schedule` and on the ticket, under `Distances and fees`. Prices are here and on RunSignUp.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Google still shows the old date',
        body: [
          {
            kind: 'p',
            text: 'Google looks again in its own time, often after a few days. There is nothing to do here.',
          },
        ],
      },
      { kind: 'seealso', items: ['website-status', 'publish-a-change', 'race-notices'] },
    ],
  },
  {
    slug: 'undo-earlier',
    category: 'Undo and fix',
    title: 'Undo a change',
    icon: 'restore',
    lead: 'From a minute ago, from this week, or from before that.',
    diy: 'mixed',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'You have not published it' },
      {
        kind: 'p',
        text: 'Runners have seen nothing. Click the three dots beside the `Publish` button at the bottom right and choose `Discard changes`. It goes back to what is on the website now. On a page, `Undo last change` in the same menu steps back one change at a time.',
      },
      { kind: 'h', text: 'You published it in the last three days' },
      {
        kind: 'steps',
        items: [
          'Open it and click `History`, at the top.',
          'A list of every change opens, with who made it and when. Click one to see how it was then.',
          'To go back to it, press `Revert to revision` at the bottom right.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'It was longer ago' },
      {
        kind: 'p',
        text: `The website is copied every night. Tell ${HELPER} what it is, by the name you see in the Studio, and roughly which day it was still right. It comes back as a draft for you to look at and publish.`,
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'Ask within two weeks if you can.',
        text: 'Nightly copies are kept for fourteen days, and a weekly copy for longer.',
      },
      { kind: 'seealso', items: ['bring-it-back', 'change-not-showing'] },
    ],
  },
  {
    slug: 'bring-it-back',
    category: 'Undo and fix',
    title: 'Take something down, or bring it back',
    icon: 'trash',
    lead: 'Nothing here is gone for good until you say so.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Take it down' },
      { kind: 'p', text: 'Open it and click the three dots at the bottom right.' },
      {
        kind: 'table',
        head: ['Choose', 'When'],
        rows: [
          [
            '`Take off the website`',
            'You may want it again. Runners stop seeing it and your words stay as a draft.',
          ],
          [
            '`Archive`',
            'A page you built. Press `Publish` afterwards, or runners can still see it.',
          ],
          ['`Move to Trash`', 'You are done with it.'],
        ],
      },
      { kind: 'h', text: 'Bring it back from the Trash' },
      { kind: 'path', items: ['Upkeep', 'Trash'], link: { pane: 'trash' } },
      {
        kind: 'steps',
        items: [
          'Click `Upkeep` in the menu to open it, then `Trash`.',
          'Open the thing you want and press `Bring it back`.',
        ],
      },
      {
        kind: 'p',
        text: 'It goes back where it was, and back on the website if it was there before. An archived page is under the `Archived` tab of `Pages`: choose `Restore`, then publish.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I deleted something by mistake',
        body: [
          {
            kind: 'p',
            text: `Just now? The note that came up has an \`Undo\` button. Otherwise look in the \`Trash\`, under \`Upkeep\`. If it is not there, ask ${HELPER}.`,
          },
        ],
      },
      {
        kind: 'fold',
        title: 'It says this cannot go in the Trash yet',
        body: [
          {
            kind: 'p',
            text: 'Something else on the website still uses it, and the message names what. Take it out of there first, publish that, then try again.',
          },
        ],
      },
      { kind: 'seealso', items: ['undo-earlier', 'redirects'] },
    ],
  },
  {
    slug: 'redirects',
    category: 'Undo and fix',
    title: 'Keep an old web address working',
    icon: 'redirect',
    lead: 'Send people who use an old address to the right page.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'callout',
        tone: 'positive',
        title: 'You changed the address of a page here?',
        text: 'Then it is already done. When you publish, a note says `Old link kept working`.',
      },
      { kind: 'h', text: 'Any other address' },
      { kind: 'p', text: 'For a misspelling on a flyer, or an address from the old website:' },
      { kind: 'path', items: ['Content', 'Redirects'], link: { pane: 'pages;redirect' } },
      {
        kind: 'steps',
        items: [
          'Open `Content`, then `Redirects`, and start a new one.',
          'In `Old address (that should forward)`, type what people are using, starting with a slash, like **/volunteer**.',
          'In `Send them to`, type where they should go, like **/volunteers/**.',
          'Press `Publish`. It works after the next website update.',
        ],
      },
      {
        kind: 'p',
        text: 'Leave old ones alone. They cost nothing, and each one is a runner who still arrives.',
      },
      { kind: 'seealso', items: ['page-templates', 'bring-it-back'] },
    ],
  },

  // ── Upkeep ─────────────────────────────────────────────────────────────────
  {
    slug: 'checkup',
    category: 'Upkeep',
    title: 'See what needs attention',
    icon: 'check',
    lead: 'The Checkup reads the whole website and lists what is worth fixing.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Upkeep', 'Checkup'], link: { tool: 'checkup' } },
      {
        kind: 'steps',
        items: [
          'Click `Upkeep` in the menu to open it, then `Checkup`.',
          'Start with `Needs doing`. The button on each line opens the thing at the right spot.',
          'Fix it and press `Publish`.',
        ],
      },
      { kind: 'h', text: 'What it looks for' },
      {
        kind: 'bullets',
        items: [
          'A race date that has passed, or prices that have all ended.',
          'Results that should be in by now, and early starters nobody marked.',
          'Anything still not confirmed, and sponsors with no logo.',
          'Photos with no description, empty sections, and links that go nowhere.',
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'It never changes anything.',
        text: 'It only points. Not everything on it matters: a sponsor with no logo looks fine.',
      },
      { kind: 'seealso', items: ['home-page', 'the-not-confirmed-marker'] },
    ],
  },
  {
    slug: 'work-in-a-list',
    category: 'Upkeep',
    title: 'Work in a list',
    icon: 'list',
    lead: 'Search it, sort it, and change several things at once.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'Race notices, pages, downloads, saved sections and redirects are **tables**.',
      },
      {
        kind: 'bullets',
        items: [
          'The button at the top makes a new one, like `New race notice`.',
          'The tabs show one kind at a time, like `Drafts` or `Showing`. The number beside each is how many.',
          'Click the name of a column to sort by it.',
          'The round dots with a tick, at the start of a row, choose several at once. Then press `Publish` or `Move to Trash` once for all of them.',
        ],
      },
      { kind: 'h', text: 'The lists you put in order' },
      {
        kind: 'p',
        text: 'Distances, the schedule, course features and sponsors show on the website in the order you give them. Drag a row by the dots at its left. The plus at the top right adds one.',
      },
      { kind: 'h', text: 'Results and runners' },
      {
        kind: 'p',
        text: 'There are thousands, so they open as plain lists that load as you scroll. Use [the search box](guide:find-your-way) to go straight to a runner.',
      },
      { kind: 'seealso', items: ['find-your-way', 'bring-it-back'] },
    ],
  },
  {
    slug: 'studio-on-your-phone',
    category: 'Upkeep',
    title: 'Put the Studio on your phone',
    icon: 'home',
    lead: 'An icon that opens the Studio like an app, ready for race week.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes, once on each phone',
    body: [
      { kind: 'h', text: 'On an iPhone or iPad' },
      {
        kind: 'steps',
        items: [
          'Open **Safari** and go to the website address with **/studio** on the end.',
          'Sign in. It remembers you after the first time.',
          'Tap the `Share` button, the square with an arrow pointing up. On some iPhones it is behind the button with three dots.',
          'Scroll down and tap `Add to Home Screen`, then `Add`.',
        ],
      },
      { kind: 'h', text: 'On an Android phone' },
      {
        kind: 'steps',
        items: [
          'Open **Chrome** and go to the website address with **/studio** on the end.',
          'Sign in.',
          'Tap the menu with three dots at the top right.',
          'Tap `Install app`, or `Add to Home screen` on some phones, then `Install`.',
        ],
      },
      { kind: 'h', text: 'What is different on a phone' },
      {
        kind: 'bullets',
        items: [
          'The green menu is behind the `Menu` button at the top.',
          '`Quick update` is made for a phone. Longer jobs, like building a page, are easier on a computer.',
          'Light or dark: tap your initials at the top, then choose under `Appearance`. It changes only what you see.',
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'There is no signal at the race',
        body: [
          {
            kind: 'p',
            text: 'The Studio opens and says you are offline. Wait until you are back online before you change anything important, so you can see it was saved.',
          },
        ],
      },
      { kind: 'seealso', items: ['quick-update', 'race-week'] },
    ],
  },
  {
    slug: 'reading-your-report',
    category: 'Upkeep',
    title: 'Read your Report',
    icon: 'activity',
    lead: 'How many people came and what they did, next to the same time a year before.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Click `Upkeep` in the menu, then `Report`. If it is not there, it is not switched on for you.',
          'Pick `Month`, `Quarter` or `Year`, then which one from the list beside it.',
          'The small **i** beside a number says how it is counted.',
        ],
      },
      { kind: 'h', text: 'What the words mean' },
      {
        kind: 'table',
        head: ['It says', 'What it means'],
        rows: [
          [
            'so far',
            'The period is not over. It counts through yesterday and is set against the same days a year before.',
          ],
          ['`Not tracked yet`', 'The website was not counting this then. That is not zero.'],
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'A sign-up click is not an entry.',
        text: 'The website sees somebody press a link to RunSignUp. It cannot see whether they finished, so RunSignUp has the true count.',
      },
      {
        kind: 'p',
        text: 'The race turns on one day a year, so most comparisons start to mean something after the next race.',
      },
      { kind: 'seealso', items: ['home-page', 'registration-opens'] },
    ],
  },
];

/** The pages under "Start here" on the guides home, in order (kit.config.ts guide.start). */
export const GUIDES_TO_START = ['start-here', 'publish-a-change', 'quick-update', 'race-week'];

/**
 * Which guides "Help for this page" shows for each document type (kit.config.ts
 * guide.forType, PORTS.md card 110). '*' is the fallback for anything unlisted.
 */
export const GUIDES_FOR_TYPE: Record<string, string[]> = {
  '*': ['publish-a-change', 'help-panel', 'undo-earlier'],
  homePage: ['edit-a-page', 'add-a-section', 'reuse-sections', 'synced-sections', 'change-a-photo'],
  page: [
    'edit-a-page',
    'add-a-section',
    'page-templates',
    'reuse-sections',
    'synced-sections',
    'share-a-preview',
    'menus-and-footer',
    'bring-it-back',
  ],
  sectionPreset: ['reuse-sections', 'synced-sections'],
  race: [
    'change-the-race-date',
    'registration-opens',
    'hours-and-address',
    'the-not-confirmed-marker',
    'yearly-checklist',
  ],
  distance: ['entry-fees', 'registration-opens', 'the-not-confirmed-marker'],
  scheduleItem: ['race-day-schedule', 'race-week', 'the-not-confirmed-marker'],
  courseFeature: ['course-features', 'the-not-confirmed-marker'],
  sponsor: ['sponsors', 'bring-it-back'],
  announcement: ['race-notices', 'quick-update', 'race-week'],
  raceResult: ['mark-a-trekker', 'results-after-race-day', 'fix-a-runners-name'],
  athlete: ['fix-a-runners-name', 'a-runner-asks-to-be-removed'],
  recordEntry: ['results-after-race-day'],
  libraryDocument: ['downloads', 'bring-it-back'],
  redirect: ['redirects'],
  siteSettings: ['menus-and-footer', 'website-status'],
};

/**
 * The quiet "How to" chip after a field's description (kit.config.ts
 * guide.forField, PORTS.md card 134): the guide, and the heading it opens at.
 * src/lib/studio-guides.test.ts checks every link names a real guide and heading.
 */
export const GUIDE_FOR_FIELD: FieldGuideMap = {
  fields: {
    raceDate: { guide: 'change-the-race-date', section: 'What to change' },
    editionNumber: { guide: 'change-the-race-date', section: 'What to change' },
    streetAddress: { guide: 'hours-and-address' },
    registerUrl: { guide: 'registration-opens', section: 'The Register link' },
    runSignUpEventId: { guide: 'registration-opens', section: 'The 50K and the 27K' },
    feeTiers: { guide: 'entry-fees', section: 'The prices' },
    entryCap: { guide: 'entry-fees', section: 'The entry caps' },
    confirmed: { guide: 'the-not-confirmed-marker', section: 'How to clear it' },
    trekker: { guide: 'mark-a-trekker' },
    startDate: { guide: 'race-notices', section: 'Showing it later' },
    endDate: { guide: 'race-notices', section: 'When it comes down' },
    publishAt: { guide: 'publish-a-change' },
    navItems: { guide: 'menus-and-footer' },
    alt: { guide: 'change-a-photo', section: 'What alt text is' },
  },
  types: {},
};
