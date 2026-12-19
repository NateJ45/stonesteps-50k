// Safe to edit by hand
// =============================================================================
// The Studio's interface for the Stone Steps 50K (PORTS.md card 241)
// =============================================================================
// The ONE site-owned settings file for the interface in src/sanity/interface/ (which
// is PORTABLE and names no site). The idea: a race director's desk. The Studio knows
// where the race year stands and puts that season's jobs first, and the race's own
// lists are in the menu by name.
//
// Why each choice: docs/agent/studio-design.md. What can go here:
// docs/agent/studio-interface.md. The race's own pieces (the sign, the menu's card,
// icons and CSS): src/sanity/race/.
// =============================================================================
import type { StudioInterfaceConfig } from '../lib/studio-interface';
import { site } from '../data/site';
import { BRAND_ICON_ART } from './brandIconArt';
import { PAGE_TEMPLATES } from './pageTemplates';
import { Lockup } from './race/Lockup';
import { RaceDayCard } from './race/RaceDayCard';
import { RaceSign } from './race/RaceSign';
import {
  ArrowsGlyph,
  BibGlyph,
  BinGlyph,
  BoardGlyph,
  BoltGlyph,
  BookGlyph,
  ChartGlyph,
  CheckGlyph,
  DownloadGlyph,
  EnvelopeGlyph,
  EyeGlyph,
  FlagGlyph,
  HeartGlyph,
  HouseGlyph,
  MegaphoneGlyph,
  MenuGlyph,
  PageGlyph,
  PictureGlyph,
  PineGlyph,
  RunnerGlyph,
  StackGlyph,
  StepsGlyph,
  StopwatchGlyph,
  SwatchGlyph,
  TicketGlyph,
  TrophyGlyph,
} from './race/glyphs';

/** "Is this notice on the website now?", in GROQ: the same rule as getActiveAnnouncement. */
const STARTED = '(!defined(startDate) || dateTime(startDate) <= dateTime(now()))';
const NOT_ENDED = '(!defined(endDate) || dateTime(endDate) >= dateTime(now()))';

const IMPORTED = 'They come in from RunSignUp by themselves.';

/** "Race week: what to know" is "Page: Race week" in the New menu. */
const pageStarts = PAGE_TEMPLATES.map((t) => ({
  title: `Page: ${t.title.split(':')[0]}`,
  to: { create: 'page', template: t.id },
  icon: PageGlyph,
}));

export const studioInterfaceConfig: StudioInterfaceConfig = {
  timeZone: site.timeZone,

  // A painted trail sign: solid forest, cream words, gold for where you are.
  menu: {
    treatment: 'dark',
    width: 264,
    density: 'compact',
    brand: Lockup,
    card: RaceDayCard,
    recent: 0, // Home and Ctrl K both have the recent edits, and this menu is long enough.
    groups: [
      { title: '', tools: ['home', 'quick-update', 'messages'] },
      {
        title: "This year's race",
        fold: 'open',
        tools: [
          {
            title: 'Race day',
            to: { doc: 'race' },
            icon: BibGlyph,
            hint: 'The date, the place, the links',
          },
          {
            title: 'Distances and fees',
            to: { pane: 'this-years-race;orderable-distance' },
            icon: TicketGlyph,
            hint: 'Prices, caps and start times for the 50K and the 27K',
          },
          {
            title: 'Race-day schedule',
            to: { pane: 'this-years-race;orderable-scheduleItem' },
            icon: StopwatchGlyph,
          },
          {
            title: 'Course features',
            to: { pane: 'this-years-race;orderable-courseFeature' },
            icon: PineGlyph,
          },
          {
            title: 'Sponsors',
            to: { pane: 'this-years-race;orderable-sponsor' },
            icon: HeartGlyph,
          },
          {
            title: 'Race notices',
            to: { pane: 'announcement' },
            icon: MegaphoneGlyph,
            hint: 'The line across the top of every page',
          },
          {
            title: 'New race year',
            to: { pane: 'this-years-race;race-year' },
            icon: FlagGlyph,
            hint: 'The once-a-year list, with what is already done ticked off',
          },
        ],
      },
      {
        title: 'Results',
        fold: 'open',
        tools: [
          { title: 'Results', to: { pane: 'results-and-records;results' }, icon: BoardGlyph },
          { title: 'Runners', to: { pane: 'results-and-records;athlete' }, icon: RunnerGlyph },
        ],
      },
      {
        title: 'The website',
        fold: 'open',
        tools: [
          'presentation',
          { title: 'Pages', to: { pane: 'pages;page' }, icon: StepsGlyph },
          { title: 'Downloads', to: { pane: 'libraryDocument' }, icon: DownloadGlyph },
          { title: 'Menus and footer', to: { doc: 'siteSettings' }, icon: MenuGlyph },
          'structure',
        ],
      },
      {
        title: 'Upkeep',
        fold: 'closed',
        tools: [
          'checkup',
          'report',
          'media',
          { title: 'Brand colors', to: { pane: 'brand-kit' }, icon: SwatchGlyph },
          { title: 'Trash', to: { pane: 'trash' }, icon: BinGlyph },
        ],
      },
    ],
    // What opens under Content: only the lists that have no row of their own above.
    listItems: [
      { pane: 'pages;sectionPreset', title: 'Saved sections' },
      { pane: 'pages;redirect', title: 'Redirects' },
    ],
    icons: {
      home: HouseGlyph,
      'quick-update': BoltGlyph,
      messages: EnvelopeGlyph,
      presentation: EyeGlyph,
      structure: StackGlyph,
      checkup: CheckGlyph,
      report: ChartGlyph,
      media: PictureGlyph,
      'site-guide': BookGlyph,
    },
    hints: {
      home: 'Where the race year stands, and what needs doing',
      'quick-update': 'The jobs you do from your phone, by season',
      structure: 'Every list on the website, in one place',
      presentation: 'The website as runners see it, ready to edit',
    },
  },

  // Paper, bark, rust and forest (brand.config.json). The menu is the same forest in both.
  colors: {
    light: {
      ground: '#F4EBD6',
      card: '#FBF6EA',
      ink: '#1A1712',
      muted: '#5C513B',
      rule: '#E3D6B8',
      soft: '#EFE4CB',
      tint: '#F0E6CE',
      accent: '#A83C26',
      accentDark: '#8F3323',
      onAccent: '#FFEBBB',
      link: '#8F3323',
      ring: '#A83C26',
      rail: '#24462D',
      railInk: '#FFEBBB',
      railMark: '#FED89B',
      railEdge: '#1A3321',
    },
    dark: {
      ground: '#1A1712',
      card: '#241F17',
      ink: '#FFEBBB',
      muted: '#C9B98F',
      rule: '#3A3226',
      soft: '#2F281D',
      tint: '#2F281D',
      // Rust words do not read on bark, so the dark accent is the race's gold.
      accent: '#FED89B',
      accentDark: '#FFEBBB',
      onAccent: '#1A1712',
      link: '#FED89B',
      ring: '#FED89B',
      rail: '#24462D',
      railInk: '#FFEBBB',
      railMark: '#FED89B',
      railEdge: '#3A3226',
    },
    tones: {
      light: {
        ok: { fg: '#24462D', bg: '#DCE8DB', bd: '#A9C2AB' },
        warn: { fg: '#6B4A0C', bg: '#FBE7BE', bd: '#DDBF80' },
        alert: { fg: '#FFEBBB', bg: '#A83C26', bd: '#A83C26' },
        info: { fg: '#1A1712', bg: '#E3D6B8', bd: '#C4B48D' },
        quiet: { fg: '#5C513B', bg: '#F4EBD6', bd: '#CDBF9C' },
        draft: { fg: '#6B4A0C', bg: '#FBE7BE', bd: '#DDBF80' },
      },
      dark: {
        ok: { fg: '#9DC2A8', bg: '#1F3526', bd: '#3E7049' },
        warn: { fg: '#FED89B', bg: '#3D3016', bd: '#6E5828' },
        alert: { fg: '#FFEBBB', bg: '#A83C26', bd: '#A83C26' },
        info: { fg: '#FFEBBB', bg: '#3A3128', bd: '#5C513B' },
        quiet: { fg: '#C9B98F', bg: '#2E2820', bd: '#4A4032' },
        draft: { fg: '#FED89B', bg: '#3D3016', bd: '#6E5828' },
      },
    },
  },
  type: { headingWeight: 400, corners: 12, buttonCorners: 6 },

  // The sign first, then the race checklist and what needs a person.
  home: {
    arrangement: 'board',
    greeting: 'plain',
    actions: [{ title: 'All quick updates', target: { tool: 'quick-update' }, icon: BoltGlyph }],
    cards: [
      [
        RaceSign,
        'week',
        'needs',
        'website',
        'rail',
        'coming',
        'recent',
        'visitors',
        'videos',
        'pages',
      ],
    ],
  },

  content: {
    // Read in one go by a table, so the two imported lists (thousands of rows) keep Sanity's own
    // list, which loads as you scroll.
    plainLists: ['athlete', 'raceResult'],
    newItems: [
      { type: 'announcement', title: 'Race notice' },
      { type: 'sponsor', title: 'Sponsor' },
      { type: 'libraryDocument', title: 'Download' },
      ...pageStarts,
    ],
    overview: [
      'distance',
      'scheduleItem',
      'courseFeature',
      'sponsor',
      'announcement',
      'page',
      'libraryDocument',
      'raceResult',
      'athlete',
    ],
    icons: {
      race: BibGlyph,
      distance: TicketGlyph,
      scheduleItem: StopwatchGlyph,
      courseFeature: PineGlyph,
      sponsor: HeartGlyph,
      announcement: MegaphoneGlyph,
      raceResult: BoardGlyph,
      athlete: RunnerGlyph,
      recordEntry: TrophyGlyph,
      raceDay: BibGlyph,
      homePage: StepsGlyph,
      page: StepsGlyph,
      notFoundPage: PageGlyph,
      sectionPreset: StackGlyph,
      redirect: ArrowsGlyph,
      libraryDocument: DownloadGlyph,
      siteSettings: MenuGlyph,
      'race-year': FlagGlyph,
      'brand-kit': SwatchGlyph,
      trash: BinGlyph,
    },
    collections: {
      announcement: {
        title: 'Race notices',
        one: 'race notice',
        noun: 'race notices',
        newLabel: 'New race notice',
        explain:
          'The line across the top of every page. Only one shows at a time, the urgent one first.',
        emptyLead: 'Parking, bib pickup, the weather: put one up and runners see it on every page.',
        extraLabel: 'Style',
        groq: {
          title: 'coalesce(message, internalTitle)',
          extra: 'select(style == "urgent" => "Red", style == "highlight" => "Gold", "Plain")',
        },
        tabs: [
          'all',
          {
            key: 'showing',
            label: 'Showing',
            filter: `enabled == true && ${STARTED} && ${NOT_ENDED}`,
          },
          { key: 'waiting', label: 'Waiting', filter: `enabled == true && !${STARTED}` },
          { key: 'ended', label: 'Ended', filter: `enabled == true && !${NOT_ENDED}` },
          { key: 'off', label: 'Switched off', filter: 'enabled != true' },
        ],
      },
      page: {
        title: 'Pages',
        one: 'page',
        noun: 'pages',
        newLabel: 'New page',
        explain:
          'The course, the records, contact, and any page you add. New, at the top, has ready-made starts.',
      },
      libraryDocument: {
        title: 'Downloads',
        one: 'download',
        noun: 'downloads',
        newLabel: 'New download',
        explain: 'Course maps, the waiver and other files runners can download.',
        emptyLead: 'Course maps and the waiver go here.',
      },
      distance: {
        title: 'Distances and fees',
        explain: 'The 50K and 27K tickets: prices, caps and start times.',
        newLabel: 'New distance',
      },
      scheduleItem: {
        title: 'Race-day schedule',
        explain: 'What happens when on race morning, in the order the website shows it.',
        newLabel: 'New line',
      },
      courseFeature: {
        title: 'Course features',
        explain: 'The short notes about the trail on the course page.',
        newLabel: 'New feature',
      },
      sponsor: {
        title: 'Sponsors',
        explain: 'Who backs the race this year, in the order the website shows them.',
        newLabel: 'New sponsor',
      },
      raceResult: {
        title: 'Results',
        explain: `Every finish since 2003. ${IMPORTED}`,
        readOnly: true,
      },
      athlete: {
        title: 'Runners',
        explain: `Fix a misspelled name here and it changes everywhere. ${IMPORTED}`,
        readOnly: true,
      },
      sectionPreset: {
        title: 'Saved sections',
        one: 'saved section',
        noun: 'saved sections',
        newLabel: 'New saved section',
      },
      redirect: {
        title: 'Redirects',
        one: 'redirect',
        noun: 'redirects',
        newLabel: 'New redirect',
        explain:
          'Old addresses and where they go now. Most are made by themselves when an address changes.',
      },
    },
  },

  editor: {
    layouts: {
      distance: {
        cards: {
          status: ['confirmed'],
          web: ['slug', 'featured'],
          organize: ['startTime', 'trekkerNote', 'entryCap', 'runSignUpEventId'],
        },
      },
      announcement: {
        cards: { status: ['enabled'], organize: ['startDate', 'endDate', 'style'] },
        publishAtField: 'startDate',
        endsAtField: 'endDate',
      },
      raceResult: { cards: { status: ['trekker'], organize: ['sourceNote', 'timeSource'] } },
      libraryDocument: {
        cards: { status: ['publishAt', 'expires'], organize: ['category', 'date'] },
        publishAtField: 'publishAt',
        endsAtField: 'expires',
      },
    },
    // The race keeps its five tabs; the rest are a handful of boxes each.
    plain: [
      'race',
      'homePage',
      'notFoundPage',
      'siteSettings',
      'scheduleItem',
      'courseFeature',
      'sponsor',
      'athlete',
      'redirect',
      'sectionPreset',
    ],
  },

  ready: {
    rules: {
      race: [
        { field: 'raceDate', kind: 'filled', what: 'the race date' },
        { field: 'editionNumber', kind: 'filled', what: 'the edition number' },
        {
          field: 'registerUrl',
          kind: 'filled',
          what: 'the RunSignUp link',
          detail: 'Every Register button uses it.',
        },
        { field: 'streetAddress', kind: 'filled', what: 'the street address' },
      ],
      distance: [
        { field: 'startTime', kind: 'filled', what: 'a start time' },
        { field: 'entryCap', kind: 'filled', what: 'an entry cap' },
        {
          field: 'runSignUpEventId',
          kind: 'filled',
          what: "this year's RunSignUp event number",
          detail: 'It changes every year. An old one sends runners to a closed event.',
        },
        { field: 'feeTiers', kind: 'filled', what: 'the entry fees' },
      ],
      announcement: [
        { field: 'message', kind: 'filled', what: 'the notice itself' },
        {
          field: 'endDate',
          kind: 'filled',
          what: 'a last day',
          detail: 'Without one it stays up until somebody switches it off.',
        },
      ],
      sponsor: [
        { field: 'logo', kind: 'filled', what: 'a logo' },
        { field: 'url', kind: 'filled', what: "the sponsor's website" },
      ],
    },
  },

  // The race's icon plates where a screen has nothing to show.
  emptyArt: BRAND_ICON_ART,
};
