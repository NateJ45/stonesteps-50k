# The Studio's design: a race director's desk

Written 2026-12-18, built 2026-12-19 (starter card 241). The shared interface (side menu, Home, tables, focused editor)
comes from `ncs-astro-sanity-starter`; this file says what Stone Steps puts in it and how it looks. It is built in
`src/sanity/studioInterface.config.ts` and `src/sanity/race/`. **Section 12 lists what was built differently.**
Who edits and which job happens when is in `studio-plan.md`; this file does not repeat it. Colors and type come from
`DESIGN.md` and `brand/brand.config.json`.

**The idea in one line:** the Studio always knows where the race year stands (race just run, building up, race week,
race day), says so at the top of Home, and puts that season's jobs first.

## 1. Who it is for

| Person            | Where and when                                                    | What the Studio must do for them                                |
| ----------------- | ----------------------------------------------------------------- | --------------------------------------------------------------- |
| The race director | A phone at The Oval in race week, a desk in winter and spring     | Show the few jobs of this season, large enough for a thumb      |
| The developer     | A desk, any time                                                  | Reach everything, including the panes the staff view hides      |
| A reviewer        | A volunteer or sponsor with a private preview link, never a login | Nothing changes: "Share a preview" stays on the document's menu |

The race director gets the **staff view** (no Media, Report, race days or hand-typed records). Those rules stay in
`kit.config.ts` (`staff`, `staffTools`, `staffHiddenPanes`), and the menu lists only what the signed-in person has.

## 2. The race year, in four phases

One pure, tested function (`racePhase()`, new, `src/lib/race-phase.ts`) reads `race.raceDate` in the race's own time
zone. It changes order and emphasis only: **no job is ever hidden by it**, because the menu and Ctrl K hold them all.

| Phase              | When                                               | Home's heading line         | What leads                                              |
| ------------------ | -------------------------------------------------- | --------------------------- | ------------------------------------------------------- |
| **After the race** | The date on file has passed, or there is no date   | "The 24th running is done." | Results and trekkers for 30 days, then next year's date |
| **Building up**    | A future date, more than 10 days away              | "142 days to race day."     | Registration, prices, volunteers, sponsors              |
| **Race week**      | 10 days to 1 day before (the checklist's own rule) | "4 days to race day."       | Notices, schedule, parking                              |
| **Race day**       | The day itself                                     | "It is race day."           | Urgent notice, start time                               |

The edition number and the day count are derived, never typed. Days, not a ticking clock: this is a desk, and the
public site already has the countdown.

## 3. The menu

A painted trail sign: solid forest, cream words, gold for where you are. The race's own lists are **in the menu by
name**, not folded under "Content", because they are the job. Groups open and close, and each browser remembers.

| Group                | Item                  | Opens (existing id)                              | Sign at the right         |
| -------------------- | --------------------- | ------------------------------------------------ | ------------------------- |
| (top, no title)      | Home                  | tool `home`                                      |                           |
|                      | Quick update          | tool `quick-update`                              |                           |
|                      | Messages              | tool `messages`                                  | count of new messages     |
| **This year's race** | Race day              | document `race`                                  | dot when a draft waits    |
|                      | Distances and fees    | type `distance`                                  | drafts waiting            |
|                      | Race-day schedule     | type `scheduleItem`                              | drafts waiting            |
|                      | Course features       | type `courseFeature`                             | drafts waiting            |
|                      | Sponsors              | type `sponsor`                                   | number of sponsors        |
|                      | Race notices          | pane `announcement`                              | "Up" when one is showing  |
|                      | Start a new race year | pane `this-years-race;race-year`                 | "3 of 10" done            |
| **Results**          | Results               | pane `results-and-records;results`               | latest year               |
|                      | Runners               | pane `results-and-records;athlete`               |                           |
| **The website**      | Live preview          | tool `presentation`                              |                           |
|                      | Pages                 | pane `pages;page`                                | number of pages           |
|                      | Downloads             | pane `libraryDocument`                           |                           |
|                      | Menus and footer      | document `siteSettings`                          |                           |
|                      | All content           | tool `structure` (the overview: a card per list) | changes not yet published |
| **Upkeep**           | Checkup               | tool `checkup`                                   | number marked Needs doing |
|                      | Report                | tool `report` (administrators, when switched on) |                           |
|                      | Media                 | tool `media` (not in the staff view)             |                           |
|                      | Brand colors          | pane `brand-kit`                                 |                           |
|                      | Trash                 | pane of the kit's Trash                          |                           |
| (foot)               | Race day card         | section 5                                        |                           |
|                      | Site Guide            | tool `site-guide`                                |                           |
|                      | View the website      | `/` in a new tab                                 |                           |
|                      | Collapse, Shortcuts   | Ctrl/Cmd + \ and ?                               |                           |

- **Upkeep starts closed**, the rest open. A closed group shows a dot if something inside needs doing, so a closed
  Upkeep cannot hide a failing Checkup.
- **Brand colors and Trash** are desk panes, not tools. They sit here because that is where someone looks for them.
- No "Recently edited" list in the menu (Auburn has one). This menu is already about twenty lines, and Home and
  Ctrl K both show recent edits.
- **Phones:** the same groups in the same order in the drawer, on the same forest. All groups open.

### Everything that is in the Studio today, and where it goes

| Today                                                                                                                                              | After                                                                           |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Home, Quick update, Messages, Site Guide, Checkup, Live preview, Media, Report                                                                     | In the menu (above), same tool names, same staff rules                          |
| Vision (local development only)                                                                                                                    | "More", local development only, unchanged                                       |
| This year's race: race, distances, schedule, course features, sponsors, race year                                                                  | In the menu by name                                                             |
| "Sponsors as a table", "Race notices as a table"                                                                                                   | Their columns become the main tables; both old pane ids keep opening            |
| Results by year, All results, Runners                                                                                                              | Results and Runners in the menu; the year list becomes the table's Year filter  |
| Records the results cannot prove, Race days                                                                                                        | Links in the Results table's header, hidden in the staff view exactly as now    |
| Home page, Page not found page                                                                                                                     | The Pages table's header, "Built-in pages"                                      |
| Pages, Saved sections, Redirects                                                                                                                   | Pages in the menu; the other two in the Pages table's header and on All content |
| Race notices, Downloads, Site setup, Brand colors, Trash                                                                                           | In the menu                                                                     |
| Undo, Redo, Check this page, Save a section as preset, Copy share link, Share a preview, Earlier versions (off), Duplicate, Archive, Move to Trash | The document's "..." menu, unchanged                                            |
| Help for this page, Before you publish, "How to" chips, writing help, character counts, Google preview                                             | The editor, unchanged                                                           |
| Page templates (10) and insert-section menu                                                                                                        | New, then Page; unchanged                                                       |
| Tours (first visit, developer, Quick update, publish, race year), welcome, What's new                                                              | Kept; section 9 lists the anchors they need                                     |
| Status line ("is it live?")                                                                                                                        | Top bar and Home's website card                                                 |
| Fetch the latest results card                                                                                                                      | Home, plus a button in the Results table's header                               |
| Light, dark and system appearance                                                                                                                  | The account menu. **It must not be lost** when Sanity's own user menu is hidden |
| The phone app (home-screen icon, opens on Home)                                                                                                    | Unchanged                                                                       |

Pane ids are load-bearing: Home, the Checkup, `raceYearSteps.ts`, the guides and the tours all link to them. None is
renamed or removed.

## 4. Top bar, New and Ctrl K

- **Left:** the screen's name in Staatliches; under it the date, or the way back ("Race-day schedule / 50K start").
- **Middle:** "Search or jump to...", Ctrl K.
- **Right:** the live status, the bell, New, the account menu (name, Appearance, Site Guide, shortcuts, sign out).
- **New** offers Race notice, Sponsor, Page (opens the template list) and Download. Schedule lines and course features
  are made from their own tables. Results and runners are never on it: the nightly import writes them.
- **The bell** has two sources: the website's last update (going live, live, failed) and new messages.
- **Ctrl K** finds every menu item, every Quick update form, "Change the race date", "Fetch the latest results", and
  documents by name. Runners are searched by name here too, so "fix a name" is: Ctrl K, type the name, Enter.

## 5. Home

The figures and dates in the sketch are examples; the next race date is not set yet. Auburn's Home is a greeting over a row of buttons. This one opens on **a race-day sign over a line of mile posts**, so the two do not look alike even in gray.

```
+----------------------------------------------------------------------------+
| GOOD MORNING, DAVE                                        [ bib plate ]    |
| 142 DAYS TO RACE DAY              (Staatliches, cream)    [ SUN OCT 24 ]   |
| o-------o-------o----[you are here]----o--------o------o   [ 24th running]  |
| raced  results  date set           price up   race week  race day          |
| ~~~~~~~~~~~~~~~~~~~ the 50K elevation profile ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ |
+----------------------------------------------------------------------------+
| [season job 1, rust plate]  [job 2]  [job 3]  [job 4]   All quick updates > |
+---------------------------------------------+------------------------------+
| RACE CHECKLIST              5 of 8          | YOUR WEBSITE   Live           |
| rows that tick themselves                   | picture, updated 6 min ago    |
| The full race-year list, 3 of 10 >          +------------------------------+
+---------------------------------------------+ RACE RESULTS                  |
| NEEDS YOU  2                                | last fetched, Fetch now       |
| messages, fixes, unpublished changes        +------------------------------+
+----------------------+----------------------+ THIS WEEK'S VISITS            |
| RECENT EDITS         |                      | visits, Google, top page      |
+----------------------+----------------------+------------------------------+
| Site Guide - Email for help - Show me around - What's new - staff view      |
+----------------------------------------------------------------------------+
```

1. **The race-day sign.** Forest band, the existing contour and elevation strip at its foot. Heading from section 2. The
   bib plate (cream stock, bark ink, hard shadow) shows the date and edition and opens the race document. When the
   date has passed it reads "NEXT RACE DAY: NOT SET" with the button **Set the date**.
2. **The mile posts.** A short line of posts: last race, results in, next date set, each price step, race week, race
   day. Each is derived: the race date, the fee tiers' end dates, the newest result year. A passed post is filled, the
   next one is gold, and a post with no date is hollow and says "not set". It is an ordered list to a screen reader,
   and on a phone it becomes one sentence: "Next: the price goes up on Feb 1."
3. **Quick actions**, four at most, by phase. They open the forms and fields that exist today:

   | Phase                    | 1 (rust plate)                  | 2                                | 3                     | 4                            |
   | ------------------------ | ------------------------------- | -------------------------------- | --------------------- | ---------------------------- |
   | After, first 30 days     | Tell runners the results are in | Mark a trekker                   | Look at the results   | Change the race date         |
   | After, date still to set | Change the race date            | Entry fees and caps              | Start a new race year | Put up a race notice         |
   | Building up              | Put up a race notice            | Entry fees and caps              | Ask for volunteers    | Add a sponsor                |
   | Race week                | Put up a race-week notice       | Change the start time or parking | Race-day schedule     | Urgent: a change on race day |
   | Race day                 | Urgent: a change on race day    | Change the start time or parking | Race notices          | Race-day schedule            |

   A Quick update form keeps its own season (`when`). An action whose form is out of season opens the matching list.

4. **Race checklist.** The eight jobs in `kitConfig.thisWeek`, the same rules, hand ticks included. Open jobs first,
   done ones folded to "5 done". The last row links to the ten-step race-year list.
5. **Needs you.** Checkup findings, new messages, changes saved but not published. A finding already on the checklist is
   not repeated here.
6. **Your website**, **Race results** (the existing card, race-only), **visits**. The visits card keeps its "not set up
   yet" line until the Worker has its keys.
7. **Coming up.** Taken out on 2026-12-19 (card 247): it listed scheduled pages and downloads, and scheduled publishing is gone. Home no longer draws it, and the cards after it move up.
8. **Recent edits.** Five, without the nightly import's rows (`recentIgnoreTypes`).
9. **Foot.** Everything in today's foot, plus "Watch how it is done". "Your pages" becomes All content.

**Race week and race day, on a phone,** the order changes: sign, quick actions, **the race-day card** (start times by
distance, parking, the notice now showing and when it ends), Needs you, website, then the rest. The same card, small,
sits at the foot of the menu on a desk all year. One look answers "what does the website say right now?"

**The other phases on a phone:** sign, quick actions, checklist, Needs you, website, results, recent, visits.

## 6. Tables

| List                      | Columns                                        | Filters and tabs                  | Opens sorted by | Note                                                 |
| ------------------------- | ---------------------------------------------- | --------------------------------- | --------------- | ---------------------------------------------------- |
| Distances and fees        | Name, miles, start, cap, price now, confirmed  | none (two rows)                   | site order      | Price now uses `currentFeeTier()` from `race-cta.ts` |
| Race-day schedule         | Time, what happens, detail, confirmed          | All, Not confirmed                | site order      |                                                      |
| Course features           | Title, first line, confirmed                   | All, Not confirmed                | site order      |                                                      |
| Sponsors                  | Logo, name, website                            | All, Needs a logo                 | site order      | Replaces "Sponsors as a table"                       |
| Race notices              | Message, style, showing from and until, state  | Showing, Waiting, Ended, Off, All | newest end      | Trash allowed                                        |
| Results                   | Place, runner, distance, time, age, trekker    | **Year**, distance, Trekkers      | fastest first   | Opens on the latest year; read only                  |
| Runners                   | Name, city, races run, last year               | search                            | name            | Row menu: View on the website (`/runners/<slug>/`)   |
| Pages                     | Title and address, in the menu, updated, state | All, Live, Drafts, Archived       | title           | New opens the templates                              |
| Downloads                 | Title, group, date, take down after, state     | All, Live, Ended                  | newest          | Trash allowed                                        |
| Saved sections, Redirects | Name, kind / From, to, permanent               | none                              | name            |                                                      |

Four rules this site needs and Auburn did not:

1. **Dragging to reorder must survive.** Distances, schedule, course features and sponsors print on the site in
   `orderRank` order. Their tables keep that order and carry a **Change the order** link to today's drag list, at its
   present id (`this-years-race;orderable-...`).
2. **Results and Runners are big and read only.** About 2,200 results and 1,400 runners. The table asks the server for
   one year at a time, or 100 rows at a time, and never loads them all. No New, no checkboxes, no bulk publish, no
   Trash. A line at the top says where they come from: "These import themselves from RunSignUp."
3. **Times are mono** (JetBrains Mono, tabular figures), as everywhere on the site.
4. **Only one notice shows at a time.** When two are switched on, the table marks the one the website is really
   showing, with the same rule the site uses, and the other reads "On, behind another".

## 7. The editor

One bar at the top (back to the list, title, state, Publish), the writing at the left, small cards at the right.

| Type                                                                                         | Left                                                                 | Cards at the right                                                                                            |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Race day                                                                                     | The five tabs as now (Basics, Where, Links, Entry fees, People)      | State: confirmed. Race day: the date in words, days to go                                                     |
| Distance                                                                                     | Name, kicker, loops, miles, description, what is included, fee tiers | State: confirmed. On race day: start, trekker start. Entry: cap, RunSignUp event. Web address: slug, featured |
| Race notice                                                                                  | Internal name, message, link                                         | State: on or off. When: from, until. Style                                                                    |
| Page                                                                                         | Sections (the full-width section editor)                             | State: Web address. Menu: archived. Google and sharing                                                        |
| Download                                                                                     | Title, file, note                                                    | State: take down after. Group and date                                                                        |
| Result                                                                                       | Runner, distance, year, time (read only)                             | Trekker: the one box a person ticks. Note on the source                                                       |
| Home, Site settings, schedule line, course feature, sponsor, runner, redirect, saved section | One column, one sheet                                                | The bar and state only                                                                                        |

- **"Not confirmed" is a state of its own**, amber, beside Live, Changes, Draft, Ended, Archived. The public
  page shows the same marker, so the two must use the same words.
- `confirmed` on the race document has no tab today, so it shows only under "All fields". Phase 2 puts it on Basics
  (presentation only; no data changes; `npm run typegen` after).
- **Ready to publish** covers race, distance, notice, page and sponsor. Race: a future date, the edition, a Register
  link, the address. Distance: a start time, a cap, a RunSignUp event, tiers that have not all ended. Notice: message and
  last day. Page: title, address, a Google description, a description on every picture, no leftover template text,
  links that work. Sponsor: a logo with words, a website. It never blocks Publish.
- **Live preview** keeps the page list, click-to-edit, section controls and undo, with the page outline added.

## 8. How it looks

The site's grammar is "objects on a ground". In a tool used for an hour, that is rationed: **one** raised object per
screen region, everything else flat with a hairline.

- **Ground and cards.** Soft paper ground, paper cards, 12px corners, a 1px divider line, no blur anywhere.
- **The hard offset shadow** (3px 4px, no blur) goes on the bib plate, the one rust button and the floating bulk bar.
  Nowhere else.
- **The lean** (the -7deg sign plate) goes on Home's first quick action only. Publish is the same rust plate, upright.
- **The trail blaze.** The current menu item is a darker cut in the sign with an upright gold bar, 4 by 16px, the shape
  of a painted blaze on a tree. It stays visible without color because the ground changes too.
- **Contours** (`public/studio-art/topo-tile.svg`) only behind the sign and in empty states. Mud never enters the
  Studio.
- **Type.** Staatliches for screen names, card titles and the sign (one weight, capitals, never bold, 18px or more).
  Archivo for everything read or typed. JetBrains Mono for times, dates, day counts and menu group titles.
- **Mark.** The stone steps on their bark plate (`public/favicon.svg`) with STONE STEPS in Staatliches and "50K / 27K,
  Mt. Airy Forest" in mono under it. The race's new logo replaces it when it arrives.
- **Icons.** The ten plates drawn for the race stay on cards, tables, lists and empty states. In the menu they cannot:
  half of them are forest plates and would vanish on forest. The menu uses the same drawings as one-color glyphs (bib,
  stopwatch, pine, runner, ticket, trophy, board, megaphone, heart, steps), plus plain ones in the same solid cut for
  Home, Messages, Live preview, Checkup, Report, Media, Site Guide and Trash.
- **Motion.** 150 to 200ms fades. One moment: the mile-post line draws itself once per visit. None under reduced motion.

### Empty and loading

| Where                     | Art       | Words                                                                               | Button                   |
| ------------------------- | --------- | ----------------------------------------------------------------------------------- | ------------------------ |
| Needs you                 | Steps     | "Nothing needs you. The website is looking after itself."                           | none                     |
| Race notices, Showing     | Megaphone | "No notice is up. Runners see the normal page."                                     | Put up a race notice     |
| Results, a year with none | Board     | "No results for this year yet. They arrive the morning after the timer posts them." | Fetch the latest results |
| Downloads                 | Pine      | "No downloads yet. Course maps and the waiver go here."                             | Add a download           |
| Messages                  | Runner    | "No messages. The contact form lands here."                                         | none                     |

**Large drawings** (starter card 249). Six sketched objects (a stopwatch, steps, and four more) are in
`public/studio-art/large/`, four files each (light, dark, and a 48px cut of both). `largeArt` in
`src/sanity/studioInterface.config.ts` places them: one large drawing beside Home's greeting, the Checkup with nothing to fix,
an empty list, the welcome window and the finished screen of Quick update. The stopwatch stands for an empty Race results
list (`{ raceResult: 'edit' }`); without that entry it never shows. How the slot works: `docs/agent/studio-interface.md`,
"Large drawings". The SVGs come from the craft-studio brand graphics set and are not edited here.

Loading is gray bars at the height of what is coming, never a blank card. A failed read says so in a sentence and keeps
the rest of the screen.

### Colors, light and dark

Both appearances ship, light by default, as today. **The menu and the sign are the same forest in both.**

| Part            | Light                                     | Dark                  |
| --------------- | ----------------------------------------- | --------------------- |
| Ground          | `#F4EBD6`                                 | `#1A1712`             |
| Card, top bar   | `#FBF6EA`                                 | `#241F17`             |
| Input           | `#FFF7E4`                                 | `#2F281D`             |
| Divider         | `#E3D6B8`                                 | `#3A3226`             |
| Input edge      | `#8A7F66`                                 | `#8A7F66`             |
| Ink / muted ink | `#1A1712` / `#5C513B`                     | `#FFEBBB` / `#C9B98F` |
| Link            | `#8F3323`                                 | `#FED89B`             |
| Focus ring      | `#A83C26` (gold on forest)                | `#FED89B`             |
| Button          | `#A83C26` with `#FFEBBB`, hover `#8F3323` | the same              |
| Menu            | `#24462D`, current `#1A3321`              | the same              |

Every value except the current-item cut and the pill grounds is already in `brand.config.json`.

Contrast, computed 2026-12-18 with the WCAG formula. Text needs 4.5, edges and icons need 3.

| Pair                                      | Ratio                 | Pair                             | Ratio        |
| ----------------------------------------- | --------------------- | -------------------------------- | ------------ |
| Cream on the menu                         | 8.98                  | Cream on the current item        | 11.60        |
| Soft cream `#D3C6AA` on the menu (titles) | 6.25                  | Gold on the menu / current item  | 7.80 / 10.08 |
| Bark on a cream count                     | 15.19                 | Cream count against the menu     | 8.98         |
| Ink on card / ground                      | 16.57 / 15.06         | Muted ink on card / ground       | 7.22 / 6.57  |
| Link on card / ground                     | 7.30 / 6.64           | Cream on rust / rust hover       | 5.35 / 6.70  |
| Input edge on input / card / ground       | 3.71 / 3.67 / 3.33    | Focus ring on ground             | 5.30         |
| Dark: cream on ground / card / input      | 15.19 / 13.91 / 12.38 | Dark: muted on card / input      | 8.43 / 7.50  |
| Dark: gold link on card                   | 12.09                 | Dark: input edge on input / card | 3.68 / 4.14  |

Two things measuring ruled out. **A rust count on the menu** is 1.68 against the forest, so counts are cream plates with
bark figures. **The dark theme's lighter rust** `#B8462F` carries cream at only 4.51, so buttons keep `#A83C26` in both.

State pills, words always shown, never color alone:

| Tone                              | Light ink on ground    | Ratio | Dark ink on ground     | Ratio |
| --------------------------------- | ---------------------- | ----- | ---------------------- | ----- |
| Good: Live, Done, Showing         | `#24462D` on `#DCE8DB` | 8.35  | `#9DC2A8` on `#1F3526` | 6.72  |
| Look: Changes, Not confirmed      | `#6B4A0C` on `#FBE7BE` | 6.62  | `#FED89B` on `#3D3016` | 9.50  |
| Alert: Needs a fix, Update failed | `#FFEBBB` on `#A83C26` | 5.35  | the same               | 5.35  |
| Info: New message                 | `#1A1712` on `#E3D6B8` | 12.40 | `#FFEBBB` on `#3A3128` | 10.82 |
| Quiet: Ended, Off, Archived       | `#5C513B` on `#F4EBD6` | 6.57  | `#C9B98F` on `#2E2820` | 7.51  |

A quiet pill on the ground color has no edge of its own, so every pill carries a 1px line in its ink at low strength.

### Sizes

The menu is 264px, 76px collapsed, rows 36px on a desk and 44px in the phone drawer. Home is three parts wide from
1440, two from 760, one below. Nothing scrolls sideways at 320.

### What was borrowed

Patterns only, from the UI reference library: a horizontal line of dated milestones with the passed ones filled (an
order-tracking screen), and milestone rows that carry their own tick (a roadmap dashboard). No layout was copied.

## 9. Keep these working

- **Tour anchors:** `home-banner` (the sign), `home-quick-actions`, `home-this-week` (the checklist), `home-help`,
  `home-ask`, `navbar-status`, `tool:quick-update`, `tool:structure` (All content), `tool:presentation`, `tool:checkup`,
  `tool:media`, `pane:list`, `publish`, `document-menu`, `field:raceDate`, and the `quick:` tiles. A tour that points
  into Upkeep has to open the group first.
- **Words.** The guides, tours and What's new say "in the top bar". They change to "in the menu" in the same PR, with a
  What's new entry. Guide pictures of the old frame are retaken or listed in `docs/PENDING.md`.
- **The public site does not change.** The parity gate (`npm run parity compare`) has to show no difference.

## 10. Left out, and why

| Left out                                                  | Why                                                                                      |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| This Sunday, Rota, Church accounts                        | Church tools. The race-day card is this site's answer to the first                       |
| Inbox and Contacts                                        | One contact form. Messages already does the job                                          |
| Requests, Calendar                                        | One editor and one date a year. The mile posts cover it                                  |
| Newsletter, RSVPs, Post a photo, Earlier versions         | Off today, and they stay off: they need Cloudflare set-up this work must not do          |
| A setup checklist                                         | The race checklist and the race-year list are that, and they repeat every year           |
| Volunteers as a list of people                            | Volunteers sign up on RunSignUp; the site holds only the call for them                   |
| Entry counts on Home                                      | The site cannot see entries, only clicks. A number that looks like entries would mislead |
| The starter's service, journal, testimonial and FAQ types | No routes on this site. They stay out of every menu, as now                              |

## 11. What this asks of the shared code

In order of need. If the shared version cannot do one, the fallback is what this site ships.

| Need                                                               | Fallback                                                   |
| ------------------------------------------------------------------ | ---------------------------------------------------------- |
| Dark as well as light in every shared surface                      | None: dark ships today, so it cannot be dropped            |
| Appearance in the account menu                                     | Keep Sanity's own user menu visible                        |
| A menu item can be a tool, a desk pane or a document               | Race lists as sub-items of "All content", always open      |
| Ordered tables with a "Change the order" link                      | Those four lists keep today's drag list                    |
| Read-only, server-paged tables with a filter (Year)                | Results keeps today's year list, Runners its plain list    |
| Home cards and their order come from the site; a slot for the sign | The site passes its own Home component                     |
| A card slot at the foot of the menu                                | No card there; it stays on Home                            |
| An extra state (Not confirmed)                                     | The existing "Not confirmed" badge, beside the pill        |
| Quick actions that open one Quick update form directly             | They open Quick update, where the season's forms are first |
| Card titles and checklist rules per type in the editor             | The shared card names                                      |

## 12. Built differently from the design

| The design said                                            | What was built, and why                                                                                                              |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| The sign holds the greeting                                | The shared greeting sits above the sign. A site cannot replace it                                                                    |
| Results and Runners as tables with a Year filter           | Sanity's own lists, results still by year. A shared table reads every row at once, and there are thousands                           |
| Ordered tables for distances, schedule, features, sponsors | The drag lists, as before. The order matters on the website                                                                          |
| Built-in pages, records and race days in a table's header  | Built-in pages are there. Records and race days stay in the "Results and records" list, still hidden in the staff view               |
| Each job opens its own Quick update form                   | Quick update opens on its tiles, so a job goes there only while its form is in season, and to the matching list the rest of the year |
| Rust as the accent in dark mode                            | Gold. Rust words do not read on bark. The first job on the sign is rust in both                                                      |
| "All content"                                              | "Content", the name it always had in the guides                                                                                      |
| A "Not confirmed" pill                                     | The badge that was already there                                                                                                     |
| The bell shows the website's last update and new messages  | The shared bell's own list                                                                                                           |
| Comments and tasks                                         | Sanity's Tasks are off. Comments stay on, because `OPERATIONS.md` tells people to leave notes with them                              |
