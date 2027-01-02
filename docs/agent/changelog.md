# Change history

_2027-01-02: An email box for the gap between races, switched off._ The Race has "Email box between races". On, the home page takes an address under the countdown for one message when the next date is set, confirmed by link (the family list: `/api/subscribe/`, `/email/[state]/`). Off by default, so the live site is unchanged. Before switching it on, see PENDING.

_2027-01-02: What a first-time runner could not find._ Year results pages have a women, men and age group filter (only for what the timer recorded) and a line with the finisher count, fastest, middle and last time. The distance tickets state climbing (from the recorded run, `src/lib/distance-facts.ts`) and the closing pace, say "What 2026 cost" with a processing fee between races, and the contact form checks its boxes before sending and says a dropped connection is a dropped connection. Contact says "Last run" under Start line, and the directions links note that maps call the road Trail Ridge Road.

_2027-01-02: Race photographs on the page share cards._ Home, course, records, results and contact now carry one picture already on the site (`CARD_PHOTOS` in `scripts/lib/og-inputs.mjs` picks the file and crop). Those five are JPEGs, listed in `src/data/ogPhotoPages.json`; the rest stay lettering-only PNGs. Year cards have no picture, because no photograph on the site is known to be from a given year.

_2027-01-02: The 2026 results page has its own share picture._ CI's saved copy of the content (`ci/sanity-snapshot.ndjson.gz`) predated the 2026 results, so `/results/2026/` had no card of its own. The copy is refreshed and `public/og/results-2026.png` added. CI's pinned clock stays at October 1, 2026.

_2027-01-02: The site reads right between two races._ Race day over (the footer's test, gun time behind the build clock) used to change only the phone bar. Now one rule, `raceButton` in `src/lib/race-cta.ts`, turns any button to the RunSignUp page into the results button (header "2026 results" / "Results", `CtaLink` "See the 2026 results", "See past results" and `/results/` while that year is not in); the title area's date line reads "Last run ..." when it is the race's own date; the clock says "Date to come" with "The Facebook group hears first"; the tickets show "2026 prices" plain, "Entry opens when the next date is set." and no note; the footer drops the Register row and the course page's chip says "Prices". Typing the next date in the Studio puts all of it back, with no code change. Before the race nothing changes. Race facts are read by `src/lib/race-state.ts`. Also on phones: the title-area date leaves the weekday out so it fits one line, the claim stamp sits higher off the runner's head, and a featured ticket says its kicker once (the ribbon).

_2027-01-01: Share card names, and the card generator works again._ A card takes the words before the bar in a page's search title, and the strap shows the race date only while it is still to come. `scripts/generate-og-pages.mjs` is this race's own again: a starter sync had replaced it with a copy that imports a file this repo does not have, so `npm run og:pages` could not run. It is not a shared file; do not copy the starter's over it.

_2027-01-01: Unused code removed (PENDING entry 5)._ The 17 eslint no-unused-vars warnings are gone (unused imports and bindings in Header, PageHeader, BaseLayout and five others, and two unused helpers in build-course-map). Nothing on a page changed.

_2026-12-19: fewer false warnings in the Checkup (starter PORTS.md card 248)._ The Checkup and "Before you publish" treated a type the Checkup skips (`checkup.ignoreTypes`) as not there, so a link to one read as broken, and "redirect not in use" could never show. Both now look links up among everything published.

_2026-12-19: The Studio is brought up to starter cards 244 to 247._ Card 244: the Studio keeps your place when you move between tools, screens change inside a View Transition, one title and one Publish in the editor, a Saved, Building, Live card after Publish, and small pictures of pages in the tables (the site's `public/_headers` already sends `frame-ancestors 'self'`, so they work). Card 245: every slug field uses `addressRule()` (`src/sanity/addressRule.ts`), the Redirect form and the build share `web-address.ts`, the build leaves out a redirect line Cloudflare would refuse and names it, `check-deploy-files.mjs` is the last step of `npm run build`, `sanityFetch` drops a link to a deleted document, `getAllPageSlugs` leaves out an address that cannot build, the Checkup names what the build left out, and CI builds once from awkward content (`npm run test:awkward`, last step of the Static checks job). `src/lib/redirect-spaces.ts` and its test are gone: card 245's guards replace them. Card 246: `BaseLayout.astro` takes its tab title from `pageTitle()` (joined with a bar), so a page with no title shows the site's name; guides now say "the three dots at the bottom right", and Publish is in the top bar on a computer and at the bottom on a phone; `Share a preview` is in the three-dots menu, not the row of icons. Card 247: scheduled publishing is removed. "Publish automatically at" is off custom pages, the single pages and Downloads (`_publishAt.ts`, `publish-due.mjs` and `publish-due.yml` are deleted), Home has no Coming up card, the Pages table has no Scheduled tab, and the guide fold "Publish a page later, by itself" is gone: an editor leaves a draft and presses Publish on the day. Race notices keep `Show from` and the end date, downloads keep the take-down date, and `SANITY_API_WRITE_TOKEN` stays for the weekly link check and "put it back". `src/sanity/urls.ts` uses the browser's own address, then `site.url`, instead of localhost (`studio-site-url.test.ts`). Guarded by `no-scheduled-publishing.test.ts`.

_2026-12-19: The Site Guide is a wiki, and every guide is rewritten (starter card 242)._ The layout (contents on the left, search, fold-outs, "Something's wrong?") is the starter's; the words are this site's: `src/sanity/guides/content.ts`, one job per page, in eight sections, checked against the Studio's own names by `guide-wording.test.ts`. Old slugs are kept. New pages: finding anything, publishing, course features, fetching the results, sections, downloads, the menus, a change that is not showing, the Trash, redirects, the Checkup, working in a list, the Studio on a phone. The "Start a new race year" links and the tour stops now open the right screen, the Quick update tour says what to do about a job that is out of season, and the old pictures are out, with one new one so far (Quick update on a phone). A glossary (card 243) gives 20 race words their meaning on hover. A redirect with a space in its address is left out of the build and named in the log (`src/lib/redirect-spaces.ts`), because one stopped every deploy on a sister site; slugs an editor types take only small letters, numbers and dashes (`_slugRule.ts`). The old video player and scripts are gone with the starter's.

_2026-12-19: Guide clips removed._ The two recorded clips in the Site Guide showed the old Studio, so the files, their scripts and the script list (`studio-videos.md`) are gone and `GUIDE_VIDEOS` is empty on purpose; the shared player stays until the starter retires it.

_2026-12-19: The phone Register plate no longer shows behind the desktop logo._ `lg:hidden` on the link lost to `.btn-plate`, which sets `display` outside any cascade layer. `.btn-plate--xs` now hides itself from 1024px as well as below 340px (`globals.css`); `tests/wayfinding.spec.ts` checks both edges.

_2026-12-06: Find a runner, "On this page" chips, runner totals._ `RunnerSearch.astro` (plain script, no island) searches `/runners.json` (prerendered by `src/pages/runners.json.ts` from `getRunnerIndex()`, name, slug and finish count only, `X-Robots-Tag: noindex` in `public/_headers`), fetched the first time the field gets focus. It sits on /results/, at the foot of every runner page and on the 404, whose links now include /results/. Matches are plain links; Arrow Down enters them, Escape clears. `JumpNav.astro` draws chips under the page header when `src/lib/jump-nav.ts` finds five or more bands with named anchors (only /course/ today); labels are eyebrows, the tickets read "Register". Runner pages get Finishes, First ran and Miles here tiles (`src/lib/runner-totals.ts`, miles from the "<n>K" in the distance name). New `tests/runner-search.spec.ts`. Results filter tabs were considered and left out: two short tables per year.

_2026-12-06: UX and conversion pass (Mobbin-benchmarked)._ Phones get Register without scrolling: a compact plate in the header's empty left slot (`.btn-plate--xs`, off below 340px) and the phone action bar on by default, drawn by `race-cta.ts` when Site settings has no bar for the page (date, cheapest entry on sale and Register before race day; "The 2026 results are in" and See results after). The bar is restyled as a bark ticket stub with a rust plate. The tickets mark the fee tier on sale ("Now"), strike the ended ones in the same ink and say when the price steps up; worked out at build from `endsOn` and re-checked in the browser. The footer's Next running band is the last call: one plate per distance with today's price and "Prices go up <day>". Plates get a real keyboard focus ring (CtaLink's box-shadow ring never painted under the plate's lift). Phone hero photo shortened to `min(36vh, 17rem)`; the claim stamp drops its "24th year" line (the numbers row says it); the elevation, map, poster and course-features bands step down to `py-section-md`. Contact page content: "Answered already" (eyebrow "Before you write") moved above the form in the dataset (restore note in `clients/_backups/stonesteps-50k/`). Glass, blur and soft shadows were proposed and declined: they break DESIGN.md section 4.

_2026-11-08: WCAG 2.2 AA fixes (2.4.11, 2.2.2, target size)._ `html { scroll-padding-top: calc(var(--header-h) + 0.75rem) }` stops the sticky header covering a link reached by Shift+Tab (2.4.11 Focus Not Obscured; the ActionBar's `scroll-padding-bottom` is the other edge and still applies). The sponsor ticker (`Ticker.astro`) has a Pause / Play button outside its aria-hidden window and also holds still on hover and focus-within (2.2.2 Pause, Stop, Hide); it is hidden under prefers-reduced-motion, where nothing moves. `a11y.spec.ts` and `a11y-dark.spec.ts` now pass `.withTags([... 'wcag22aa', 'best-practice'])` so axe's target-size rule runs. New `tests/wcag22.spec.ts` walks Shift+Tab at 390px and checks the ticker button.

_2026-11-07: Results clicks on the Report._ studio-status now counts `registration_click` by its link, so `board.ts` lists `results_click` (Overview tile and the Results archive part), and "Clicks to sign up" says it means the race page and sign-up form. Nothing the site sends changed.

_2026-11-06: The shared GA4 events and the Report (starter cards 217 and 218)._ `SiteEvents.astro`, `track.ts`, `event-kinds.ts` and the Report's files taken from the starter; `BaseLayout` now renders the shared `Analytics.astro` (same Cloudflare beacon and GA4 tag as before, same order), then this site's inline `registration_click` listener, then `SiteEvents`. `registration_click` and `generate_lead` are unchanged (names, parameters, middle-click); the shared layer adds `contact_click`, `directions_click`, `watch_click` and `sponsor_click`, and `src/config/events.ts` switches the rest off. The privacy page's analytics paragraph now carries a sentence derived from the events map. The Report is `src/config/board.ts`, off until the repository variable `PUBLIC_BOARD_REPORT` is `true`; our own localhost test runs in September 2026 are left out by the Worker's `hosts` setting.

_2026-10-30: CI reads Node from `.nvmrc` (starter card 209)._ Every `actions/setup-node` step asked for `node-version: 22` and took whatever 22.x the runner image had cached, and Astro 7.4.4 refuses anything below 22.23.4. A repo-root `.nvmrc` now pins 22.23.4, every workflow reads it with `node-version-file: .nvmrc`, and `engines.node` rises to match. `docs/agent/studio-kit.md` is resynced with the starter in the same change (card 210's Inbox section), so `sync-check` reads SAME.

_2026-10-28: "Fetch the latest results" on Studio Home (starter card 202)._ Dave asked how to reload results after the timer corrected the 2026 field (Daniel Wicks added at 4th in the 50K). The correction went up after the 10-27 run and the 10-28 scheduled run was late, so a manual run fixed it. A new row moves the count and would have deployed anyway, but a fixed time or place does not, and the workflow only rebuilt when the result COUNT moved. Two changes: `results-import.yml` now compares a fingerprint (count plus newest `_updatedAt` over results and runners), so a correction rebuilds the site by itself; and a Race results card on Home (`src/sanity/components/ResultsImportCard.tsx`, through the kit's new `homeRail` slot) starts the import on demand via `/api/race/results-import/`. The route sits outside `/api/studio/` because that folder is the kit's PORTABLE set.

> Running change log, moved out of CLAUDE.md so it does not load on every task.

_2026-10-30: Link labels name what they show (axe 4.14)._ The Dependabot group that brought axe-core 4.14 turned on `label-content-name-mismatch`: a link's `aria-label` must contain its visible text. The course teaser link (`CoursePosterBand.astro`) and the three `/contact` region pins (`RegionPoster.astro`) now start their labels with the words on screen ("The Oval, start and finish. Directions (opens Google Maps)"). The pins' SVG text lines also get an explicit space between them, because the build runs them together and axe read "The OvalStart and finish"; a space between `<text>` elements does not render.

_2026-10-27: /course/ layout shift fixed (PENDING 1w closed)._ The elevation strip under the course map replaced a 20px loading line and pushed the loop chips and caption down (CLS 0.13 to 0.22 live). `.cmap__profslot` in `CourseMap.astro` now reserves the strip's height from first paint (sizes track its wrap points); `tests/course-cls.spec.ts` pins /course/ CLS under 0.05 at 375 and 1280. Measured locally after: 0 at 375, 0.007 at 1280.

_2026-10-27: The flow layer as motion `fade` (starter card 192); the board hero checked and left out (card 188)._ `layout.motion` is `fade`: below the first screen each block fades up 8px over 200ms as it arrives; the older reveals rest, while the elevation draw, record strike and the RaceHero entrance stay the race's own. `flow` was not chosen: its rising lines, settling photos and page lifts read gentle next to the plates and torn edges, and would compete with the race's own moves. `flow.ts`, `flow.css`, `flow-split.ts` (+ test), `FlowMotion.astro` and `flow-motion.spec.ts` are byte-identical starter copies; motion tokens at the end of the one scale; the motion wall at `/styleguide/motion/`. The ticker opts out (`data-flow="off"`): its off-screen copies would otherwise never land. LCP and CLS on Home and `/course/` unchanged within noise (`docs/agent/animation.md`). Card 188's `hero: board` is not wanted: Home keeps `RaceHero`, the inner pages keep `PageHeader`.

_2026-10-27: One rust plate per page and named section anchors (starter card 158)._ `cta-budget.ts` and `section-anchors.ts` (+ tests, PORTABLE) wired into `SectionRenderer.astro`; `Hero`, `FinalCta`, `RaceHero`, `DistanceTickets`, `CoursePosterBand`, `CommunityBand`, `EventDetailsBlock` and `MapBlock` take `primaryVariant`. Visible on Home only: the hero's Register keeps the rust plate; the ticket Register plates, "Fly the 3D map" and "Join the group on Facebook" turn to the cream plate (the header's Register stays rust). Section ids now follow their headings (`/course/#what-to-bring`); nothing linked to the old numbered ids. Detail: `docs/agent/page-architecture.md`. The rest of card 158 (a 404 with search, calendar files) is not taken: no site search here, and `ics.ts` already came with card 173.

_2026-10-27: The layout slots (starter card 72), all at their defaults, and CtaLink on the starter's resolver._ `src/lib/site-layout.ts` and its gate test (PORTABLE), `src/data/layout.ts` (written by `apply-brand`, which gained the starter's `layout.ts` step), a `layout` block in `brand/brand.config.json` (header `inline`, hero `bleed`, density `standard`, cards `standard`, motion `reveal`) and the schema's `board` and `motion` values. `BaseLayout.astro` spreads `layoutAttrs(layout)` on `<html>`; every slot is at its default, so it adds nothing. Render-neutral: parity 37 of 37 (the one byte that moves on `/styleguide/sections/` is the calendar file's `DTSTAMP`, the build time). The starter's header, density and cards CSS and the `Hero` variants are NOT installed: this site draws its own trail-sign header and `RaceHero`, so a non-default `header`, `hero`, `density` or `cards` value does nothing here yet; the slots are in for `motion` (card 192) and so later cards can read them. `CtaLink.astro` now resolves through the starter's `ctaHref()` (`src/lib/cta-href.ts` and `src/lib/href.ts`, PORTABLE, card 187) and keeps two race-site things on top: the `internalPath` typed path (a picked page still wins) and the sign-plate variants.

_2026-10-27: The Auburn port cards (starter 186 to 198), fitted to the race._ Taken: the sync-check that finds the starter from `clients/` (186; run it with `NCS_STARTER_DIR` set, because this repo's `package.json` still carries the starter's name and the script would otherwise treat the site as the starter); `page-path.ts` and `published-links.ts` (187, the pieces later cards read); the client notes layer, wired into BaseLayout and OFF (195, the site is live); the one scale and `shapes.css` with the race's plate values (188: a 12px card corner from `--plate-radius`, a rust slab, a cream tile, no cut; this site's own Staatliches fallback faces stay, so `font-fallbacks.css` is not imported); Latest video and Downloads blocks, the page-weight spec with the race's budgets and the SVG path compactor (197; Studio > "Downloads (course maps, waivers)"); six builder blocks (193: contact card, progress, calendar buttons, icon cards, steps on a path, hub; no newsletter block, the race has no list); "Photo behind the words" as a hero Style with a short-facts card and silent clip (189); the business facts (196), which here read the race document's address (`business-data.ts` `withRaceAddress`), with the Map and directions and Opening hours blocks; the phone action bar only of card 191 (Site setup > Navigation; the trail-sign footer and the React phone drawer stay); the contact card from the facts and the regex-backslash guard (198). Not taken: 187's header and button changes (this site has no accent budget and its CtaLink keeps the typed-path escape hatch), 188's board, 190 (no Contact or Journal route here), 192's flow layer (no layout slot; the race's own reveal and hero motion stay) and 194's form builder (one form, and registration lives on RunSignUp). `wayfinding.test.ts` is left out: it pins the starter's routes, and `/contact/` is a Studio page here.

_2026-10-26: Starter cards 169, 171 and 179 pulled forward (the drift check on live starter main)._ `_seoFields.ts` (the share-image hint), `studio-icons.ts` (icons for two types this site does not have) and the Studio boot page's stale-chunk guard (`src/lib/studio-stale-chunk.ts` and its test: a tab opened before a deploy reloads itself once), plus `docs/agent/studio-kit.md`, copied byte-identical.

_2026-10-26: The builder kit (starter card 173) and optional buttons that no longer block Publish (starter card 178)._ Eight smaller page-builder blocks (columns, a button row, tabs, a timeline, a letter, event details with "Add to my calendar", directions and Event JSON-LD, a schedule, photo cards), dressed as this site's plates; the starter's wide photo, fold-outs, countdown and dated notice were left out because the Photograph band, the FAQ blocks, the race clock and Race notices already do those jobs. Page templates are grouped ("Race day: Race week") and gain A note from the race director and Race history; Race week, Course notes and Volunteer call use the new blocks. Three new saved sections (packet pickup, volunteer shifts, a note from the race director). `site.timeZone` added (the RSVP emails read it too); `src/lib/ics.ts` copied from the starter. Card 178: `ctaBlock` requires its words and link type only once the button is in use, `openInNewTab` has no initial value, and `CtaLink` draws nothing for an empty button object (the CI snapshot had no label-less button, so no page relied on the fallback). Detail: `docs/agent/sanity.md`, "The builder kit".

_2026-10-26: Playwright installs time out instead of hanging (starter card 70)._ Three docs-only PRs across the family sat 40 to 60 minutes in "Install Playwright system libraries" on 2026-10-26: the runner's Azure Ubuntu mirror fed a normal 30-second `install-deps` at 29 kB/s, and the workflows had no timeout, so a stuck apt could hold a required check for GitHub's 6-hour default. Each install attempt now runs under `timeout` (180s for `install-deps`, 360s for a full browser download), so a crawling first try is killed and the retry resumes the partial download; the step has `timeout-minutes` (8 and 15) and the Playwright job 30.

_2026-10-26: American spelling everywhere (starter cards 163 and 164)._ Nathan's call: every family site is American English. Starter cards 163 and 164 copied byte-identical (164 moves the shared Studio and site text to American spelling, including "check" for a checkbox and "Website inquiry" as the contact email subject, and makes `build-csp.mjs` fail when the CSP line passes 2,000 characters). This site's own strings had the same pass: text only, no field name, option value, key, slug or CSS class renamed. The live Sanity content was checked the same day and fixed where needed.

_2026-10-26: the drift check compares with the starter again._ `ci.yml` carried the starter's own "self-check" step, which runs `sync-check` with the repo as its own library of record, so every marked file always reported SAME and drift could never fail CI here. The step is now the one every other site runs: check out `NateJ45/ncs-astro-sanity-starter` at `main`, run `sync-check` against it, then delete the checkout. That showed one real drift: `tests/contrast.spec.ts` gained `pinClock()` in 3867a78 (the countdown changes what sits on each photograph). That is this site's own need, so the file's PORTABLE marker came off, with a header note saying what differs. The other 251 marked files match.

_2026-10-25: The /contact region map links somewhere._

Nathan found the three-pin plate not that useful: it showed where things are and left the reader nothing to do. The plate is unchanged in look, but each place in `RegionPoster.astro` is now an SVG link: Downtown and CVG open a Google Maps hotel search centred on that pin, and The Oval opens driving directions (`directionsUrl`). Straight-line miles became drive times (about 15 and 25 minutes, rounded no-traffic estimates hand-entered in the component). Each link has a transparent tap target with a dashed focus ring, and the small lines get bigger type under 480px so they stay readable on a phone.

_2026-10-25: The results import reads the 2026 trekker split, and says when RunSignUp changes shape._ The 2026 race published two result sets per distance on the RunSignUp API, "Overall Results" (trekkers present with no time) and "Including Trekkers" (everyone timed, places renumbered). The importer took the largest set, so the first nightly run would have imported 23 trekkers unflagged and shifted every place behind them. `scripts/lib/result-sets.mjs` (tested) now takes the largest non-trekker set as the archive, keeps its places, and adds anyone timed only in a trekker set with `trekker: true` and no place, matched on bib (the sets share no result ids). It also reads event names loosely ("Stone Steps 50K Trail Run" is a 50K), warns on an event it cannot place, on a recent race with no API results a week on, and on an API error, and fails the run before writing when as many timed rows are unreadable as readable. Dry run over 2017 to 2026: earlier years unchanged; 2026 is 83 + 13 trekkers (27K) and 50 + 10 (50K).

_2026-10-20: Starter card 150 synced (Quick update tiles keep their colour edge flush at the top)._

_2026-10-20: Starter card 149 synced (the kit test bench and the docs; the test bench draws the writing helper's suggestion card, so `WritingHelp.tsx` and `studio-ai.ts` are copied but the helper is not wired into this Studio, and the private-page password input is not used here)._

_2026-10-20: Starter card 148 synced (Quick update uses a wide pane: a tile grid, and a "How this goes" rail beside an open form from 860px; phones unchanged)._

_2026-10-20: Starter card 147 synced (the Checkup uses the whole pane: a count strip and the levels as columns)._

_2026-10-20: The Studio has its own devices (`studio.look`)._ A drawn mile-post marker (`public/studio-banner/mile-post.svg`) replaces the neutral dot, the connector between steps is trail-blaze dashes, and stones are laid in turn (`motion: lay`). The elevation-profile banner strip, topo texture, square bib stones and Staatliches lettering were already in place; `npm run check:look` now reports the site has settled its own devices. The schema has no count-down motion or micro-copy setting, so those stay as they are.

_2026-10-20: Starter cards 144 (Trash page) and 145 (Home as a full-width dashboard) synced; `structure.ts` uses `trashListItem`._

_2026-10-20: Starter cards 138 (follow-up), 139, 140, 141, 142 and 143 synced._ (142 puts the How-to chip under date and datetime inputs, so the Race day field gets its chip.) The marked files (live-watch, snapshot, the Studio look helpers, toasts that carry the Is-it-live stones, `check:look`) match the starter again, `sync-check` all SAME. CI here still builds from the live dataset; the pinned-snapshot workflows (card 138) are not adopted yet.

_2026-10-19: The Found on Google card was missing._ The Search Console route `src/pages/api/studio/search.ts` (starter card 136) had not been copied, so the card's request got a 404 and the card stayed hidden. The route and `studio-google.test.ts` are now in, identical to the starter.

_2026-10-19: Live-page redirect guard adopted (starter PORTS.md card 22 addendum; `fix/redirect-live-page-guard`)._ A redirect whose old address is where a published page lives now (a rename and a rename back, or a hand-filed redirect over a real page) looped another family site on 2026-10-19, because Cloudflare applies redirects before it serves files. `src/lib/redirect-guard.ts` (+ test, byte-identical to the starter) now drops such entries from the editor redirect map at build time and logs them; the `redirect` document stays in the Studio. `astro.config.mjs` wires it with `LIVE_PATH_BY_TYPE` for `page` and `journalEntry` (the slugged routes in `pathForDoc()`). The code-side launch redirects in `launch-redirects.ts` are untouched.

_2026-10-19: Visitors card now reads GA4 and Search Console through studio-status (card 136)._ wrangler.jsonc binds `SITE_DATA` (studio-status, entrypoint `SiteData`) and sets `SITE_DATA_KEY=stonesteps` and `ANALYTICS_PROVIDER=ga4`; no Google key lives on this Worker.

_2026-10-19: Studio complete, phase B (race-week pass)._ Starter card 137 is in (PORTABLE files resynced, `sync-check` all SAME). The tours, welcome and What's new are wired from `src/sanity/studio-tours.ts` (five tours: first visit for the race director, a developer start, Quick update, editing and publishing, a new race year), replacing the old `tourSteps`. Quick update now follows the race year with `when` windows, and gains an edit job (change the start time or parking on the race document), a pick-and-edit job (mark a trekker), and links to the results and to Messages; the plan is in `docs/agent/studio-plan.md`. The phone Quick update picture is cropped to the first three tiles, and the race-week notice video is recorded (`tools/tutorial-videos/scripts/race-week-notice.json`, registered in `src/sanity/guides/videos.ts`). The other five video scripts are still to record.

_2026-10-19: The Studio covers the whole race year (studio-complete, phase A)._ `docs/agent/studio-plan.md` maps the race director's weekly, seasonal and race-week jobs to the Studio. Quick update grew from two forms to six: registration is open (links to the race's Register address when none is typed), ask for volunteers, the results are in (links to `/results/`) and add a sponsor (name and website, at the end of the drag-to-order list), beside the race-week and urgent notices (builders and tests in `src/lib/quick-updates.ts`). Home's race checklist gained three season-aware jobs (Register link set; a notice up in the ten days before the race; results in during the month after it), which read as done out of season. Six new guides (registration day, volunteers, race week day by day, notices, marking a trekker, the quiet months), real field labels in the old ones, ten "How to" field chips (card 134), nine real captures in `src/sanity/guides/shots.ts` with sample names, and tour steps and modal words as data for card 137 (`src/sanity/guides/tours.ts`), with video scripts in `docs/agent/studio-videos.md`.

_2026-10-18: The race director builds pages himself (starter PORTS card 109, the authoring kit)._ Eight page templates for the race year (race week, a volunteer call, course notes and aid stations, the recap and photos, a sponsor thank-you, save the date, plus Simple and Blank), twelve race-year saved sections ready to insert (`src/sanity/sectionPatterns.ts`, seeded as drafts by `npm run seed:patterns`), the "+ Add item" menu opening on pictures of each block shot from `/styleguide/sections/` with the race's real data, saved sections that hold a pattern of up to 12 sections, synced sections ("edit once, everywhere"), and yellow warnings for empty sections, leftover example text and a custom page that does not open with its page heading. The menu no longer offers the starter's business blocks, none of which was on any page. Wording: Announcement is "Race notice" with race examples, the header button and logo descriptions name the race, a custom page's starter menu switches (which nothing on this site reads) are hidden, and the "Records the results cannot prove" list is hidden in the staff view, since every record comes from a finish.

_2026-10-18: The Studio is the race's own admin (starter PORTS cards 106, 110, 111, 114 to 120)._ The shared Studio kit replaces the race's first set of panes. Home (the first tool) took over the Welcome pane: a forest green banner with the steps mark and the 50K's elevation profile along its foot, four big buttons (race date, entry fees, a race notice, start a new race year), a **Race checklist** that ticks itself from the content (next race date set, nothing "Not confirmed", old notices off, Checkup clear) plus one hand tick (RunSignUp matches the website), Coming up, the Fix-it list, Visitors and Your pages. The Checkup pane's eight race checks are pure rules in `src/sanity/raceCheckup.ts` (the race date, stale fee steps, "Not confirmed", missing results, unmarked trekkers, sponsors without logos, the elevation chart) beside the kit's generic ones. The Help & Guide list is the Site Guide tool, with the kit's guides added in race words and the guides' emoji swapped for icons. Quick update is a race-week notice or an urgent red one from a phone (`src/lib/quick-updates.ts`). Messages reads the contact form's D1 (`migrations/0002_message_status.sql`). The desk now runs the race year: This year's race, Results and records (moved out of This year's race; shown, not invited for edits), Pages, Race notices, Site setup, Brand colours, Trash. The look: paper and rust from the site, forest chrome (`studio.chrome`), Staatliches and Archivo loaded into the Studio, ten plate icons in the site's "objects on a ground" grammar (`src/assets/brand/studio-icon-*.svg`), and the site's own `/studio/` page with a steps splash. Also: `/build-info.json` carries the commit, `deploy.yml` opens a `deploy-failed` issue on a failed deploy, `publish-due.yml` and `change-note.yml` are the starter's (schedules still off), `restore-doc.mjs` puts one document back from a backup, and a preview link can be shared for a few days. Settings each piece needs: OPERATIONS.md "The Studio kit".

_2026-10-18: The nightly results import keeps the Studio's hand fixes._ `scripts/import-results.mjs` re-imports every year from 2017 each night in October and November and every Monday after, and it wrote with `createOrReplace`, so each run threw away a result's "Ran as a trekker" tick and "Note on the source", and any runner's name, city or state corrected in the Studio. The Checkup asks for the trekker ticks and the records leave trekkers out because of them, so a tick made after a race was undone that night. Now each document is created whole if it is new, and after that only the fields RunSignUp owns are set (or unset when it stops sending one, as the replace did). The field rule is `scripts/lib/import-merge.mjs`, tested in `import-merge.test.mjs`. In the Studio the import's fields on a result (time, place, age, gender, year, distance, runner, time source) and a runner's slug are read-only, so nothing invites an edit the import would undo. `import-archive.mjs` and `import-results-html.mjs` (one-off, run by hand) still replace; read them before re-running either.

_2026-10-18: PORTABLE drift cleared against the starter (starter PORTS cards 53, 110, 111, 114)._ `src/sanity/actions/checkPage.tsx` (card 110: an exported `runPageCheck`, same behaviour) and `src/sanity/schemaTypes/_seoFields.ts` (card 111 follow-up: the fields read "Google title" and "Google description"; titles only, no data moves) are the starter's copies. `scripts/lib/write-gate.mjs` is now PORTABLE: the starter took this site's gate for `publish-due.mjs` (card 114), so the file here is the starter's copy, with the same code and a generic header (the CI allowance for `import-results` and `weather-sync` is still described in PENDING 1q and `.claude/rules/data-scripts.md`). Card 53 adopted: `Hero.astro`, `SectionHeading.astro` and `FinalCta.astro` call `splitHeadingAccent` for the script accent too, and `src/lib/scriptAccent.ts` and its test are gone, their cases living in `heading-accent.test.ts`. `npm run parity compare`: 32/32 routes unchanged. `sync-check` went from 93 same, 3 drifted, 1 missing in starter to 97 same, 0 drifted, 0 missing.

_2026-10-17: The header logo shows with JavaScript off (starter PORTS card 108)._ The theme-aware header img ships with no `src` so the inline script fetches only one variant, which left no-JS visitors with alt text. `Header.astro` now adds a `<noscript>` copy with the light logo and a scoped rule hiding the src-less img, which is only src-less when that script never ran. With JS on nothing changes.

_2026-10-15: GA4 skips automated browsers (starter PORTS card 96)._ `GoogleAnalytics.astro` is re-synced from the starter (rule 4): the tag does nothing when `navigator.webdriver` is true or the user agent matches `HeadlessChrome|Lighthouse|PTST|GTmetrix|Speed Insights`. Our own Playwright and Lighthouse runs against production were being counted as visitors (194 in one day on another site). Real browsers are unaffected. Starter PORTS card 96. `tests/ga-events.spec.ts` stubs `window.gtag` itself, so it is unaffected.

_2026-10-13: The course-features caption is declared on the block (PENDING 1r closed)._

`courseFeaturesSection` now declares `caption` on the block, the box editors see, because that is where the home page's live caption ("Hilly trails with roots and rocks...", `homePage.pageBuilder[_key=="seed-10"]`) has always been stored and where `SectionRenderer.astro` falls back to (`s.image?.caption ?? s.caption`). The caption inside the image object stays declared, hidden unless something is stored there, so no stored value becomes unknown and the block never shows two caption boxes. No dataset write: the data was right, the schema was missing a field. `npm run audit:data` over 3,580 documents now reports 0 findings, and the home page renders the same caption.

_2026-10-13: Every Sanity write script is dry by default and needs a second factor on production; `audit:data` ported (starter PORTS cards 86 and 95)._

The 25 scripts that write without `sanity-lib` now go through `scripts/lib/write-gate.mjs`: a bare run prints what it would write, and a write needs `--apply` (or the script's own `--write` / `--record`) plus `NCS_PRODUCTION_WRITE=yes` in the same command, read from `process.env` as it was before any `dotenv` call. Five of them used to write on a bare run with `--dry-run` as the opt-in (`retire-27k-records`, `import-archive`, `import-results`, `import-results-html`, `repair-athletes`), and the three seeds, `upload-images`, `apply-asset-patches` and the twelve module seeds wrote with no flag at all (those now wrap their client in `gateClient()`, which logs every write instead of sending it). `build-elevation`, `weather-sync --record` and `publish-due` already had one flag and gained the variable. `import-results`, `weather-sync --record` and `publish-due` keep writing inside GitHub Actions, since their workflows were not edited (PENDING 1q). `scripts/lib/write-gate.test.mjs` runs every gated script with its flag and no variable (exit 2, no request) and proves the open gate writes to `https://example.invalid`. The starter's `audit:data` and `backfill-array-types` came across unchanged; the first read-only run over 3,580 documents found 0 typeless array items and one orphan field (PENDING 1r). Rules: `.claude/rules/data-scripts.md`.

_2026-10-13: Distinct meta descriptions for the /results/<year>/ pages._

`src/lib/results-meta.ts` builds each year's description (120 to 155 characters) from the finisher count, race-day date and weather, and the first-placed runner in each distance, replacing the one shared sentence the audit flagged. Unit test: `src/lib/results-meta.test.ts`. Detail in `docs/agent/seo.md`.

_2026-10-13: SanityImage srcset ladder starts at 160w (starter PORTS card 93)._

The srcset ladder in `SanityImage.astro` now comes from `src/lib/imageLadder.ts` (new, with `imageLadder.test.ts`) and runs `[160, 240, 320, 400, 600, 700, 800, 900, 1200, 1600, 2400]`. It started at 400w, so small slots downloaded 1.4 to 2x the bytes they painted. A slot that needs 400px or more picks the same candidate as before (asserted in the test). When `sizes` is passed and readable, steps below 75% of its smallest slot are dropped. `SanityImage.astro` is not `PORTABLE` (this site's copy has its own props), so this is a hand-applied three-line change from starter PORTS.md card 93. Live image bytes before and after are in the PR.

_2026-10-09 - The /contact region map is a drawn plate, not a baked still._

Nathan found the re-baked map no different on a 1x screen and asked for something simpler and better looking. `RegionPoster.astro` now draws a cream plate (black edge, hard shadow, like the tickets and FAQ cards) with three pins at their real coordinates, The Oval taken from the first point of `course-geo.json`, straight-line miles computed from the same numbers, and one flat band for the Ohio. A busier version with contours, interstates and a course inset was tried and dropped as too much. `npm run map-region`, `scripts/capture-region-poster.mjs` and `public/region-poster*` are gone; the capture pipeline it used is now orphaned (PENDING 1p).

_2026-10-09 - FAQ cards start open; the /contact region map is baked at 3x._

`FaqKiosk` renders every `<details class="qa">` with `open`, so the answers read at a glance (a reader can still fold one). The region poster (`npm run map-region`) was soft on dense screens: 700px and 1400px files for a ~555px slot, and the 1.5x label on the wide one was wrong. `capture-map-poster.mjs` now takes `POSTER_SCALE` and `POSTER_WIDE`; the region wrapper captures the same 1000x750 frame at 3x and writes 700w and 1650w files, and `RegionPoster.astro` uses `w` descriptors with `sizes`. Composition is unchanged.

_2026-10-09 - Fix: internal links now end in a slash (`trailingSlash: 'always'`)._

Canonicals and the sitemap used `/course/` while every internal link was `/course`, which the host answers with a 307, so Search Console reported "Page with redirect" and "Google chose different canonical". Config sets `trailingSlash: 'always'`; hand-written links, seed scripts and Playwright routes carry the slash; Sanity-driven links go through `withSlash()` (`src/lib/links.ts`, unit-tested). API fetches use the slash form. Docs: `docs/agent/seo.md`.

_2026-10-05 - Fix: `/registered-runners` forwards to `/results/`._

The old WordPress site had a RunSignUp "Find a runner" page at this address (Wayback Machine: 200 captures from 2012 to August 2022) and it returned the 404 page here. Nathan chose `/results/` as its destination. One line in `src/lib/launch-redirects.ts` plus a test line in `launch-redirects.test.ts`; docs: `docs/agent/seo.md`, `docs/PENDING.md`.

_2026-10-05 - GA4 only fires on the production hostname, plus two goal events._

September's GA4 property held 347 sessions with hostName `localhost` (our own Playwright and Lighthouse runs, built with a developer `.env` that carries `PUBLIC_GA_ID`) against 735 real ones. `src/components/analytics/GoogleAnalytics.astro` is now the starter's PORTABLE copy (PORTS.md card 58, md5 530459bb): the snippet fires only when `location.hostname` is the host of `site` (`stonesteps50k.com` or `www`), and off it defines no `dataLayer`, no `gtag` and requests nothing. The card 58 localhost test was already in `tests/smoke.spec.ts`. The report had promised RunSignUp clicks and contact messages as goals, so two events are new (Stone Steps only): `registration_click` (`link_url`, no query or fragment) from one delegated listener (`src/lib/ga-events-listener.js`, printed inline by `GoogleAnalyticsEvents.astro`), and `generate_lead` (`form_name: 'contact'`) from `RaceContactForm` once a send is confirmed. Both are no-ops without `window.gtag`, send no form content, and add no network request. `privacy.astro` now names both actions. Docs: new `docs/agent/analytics.md`, `deployment.md` (it still said "no Google Analytics"), `.env.example`, `CLAUDE.md`, `topic-index.md`. Tests: `src/lib/ga-events.test.ts`, `tests/ga-events.spec.ts` (the click tests skip on a build without the id, as in CI).

_2026-10-05 - Fix: the old-address redirects go straight to the slash form (one hop, not two)._

The three launch redirects pointed at `/course` and `/records`, which the host answers with a 307 to `/course/` and `/records/`, so a visitor on an old address took 301, 307, 200. Their destinations now end in a slash (301, 200). Behaviour for visitors is unchanged; it saves a hop and keeps the permanent signal on the final address. `/all-time-records` is included although it predates this work, because it is the same double hop on the most linked address. The unit test pins the slash form. The 307 itself is the host's trailing-slash handling for every page and was left alone.

_2026-10-05 - Fix: two old WordPress addresses forward to /course instead of the 404._

The September analytics report showed visitors landing on `/the-course` (8) and `/dev/wordpress/course` (4) and getting the 404 page. `/the-course` was a live WordPress page (Wayback Machine 200 in March 2024); the other is a 2010 development address old links still use. Both now 301 to `/course`. The hand-written launch redirects moved out of `astro.config.mjs` into `src/lib/launch-redirects.ts` (with the existing `/all-time-records` -> `/records`, unchanged) and a unit test pins all three. No Sanity change, no CI change. Docs: `docs/agent/seo.md`.

_2026-10-03 - Fix: the image-count report step could fail a shard._

CI only. The "Report the test images fetched from Sanity" step added in the entry below counted cached images with `grep -c`, which exits 1 when the count is zero, and Actions runs steps under `bash -e`, so a shard with no cached images (a cancelled run, a cold folder) failed that step and so could fail the job and block the required `test` check. Warm runs were unaffected, which is why the first runs passed. Reproduced locally under `bash -e` (exit 1, no output) before the fix; the counts now end in `|| true`, and all four fake-folder scenarios exit 0 and print. A reporting step must never fail a job.

_2026-10-03 - The Playwright image cache is keyed per shard and reports what it saves._

CI only. The first main runs after the cache landed (PR #76) restored warm in all three shards, but the three shards shared one key, so only the first to finish could save (`Unable to reserve cache`) and the other two shards' images were never kept. Each shard now restores and saves its own set (`test-images-<os>-s<shard>-<run id>`), with the old shared prefix as a second restore key so the switch does not start empty. Two small steps in the `e2e` job count `misses.log` before and after the tests and print how many images the shard fetched from Sanity, in the log and the run summary, because that number (not the cache hit line) is what Sanity meters. No job or step names that gate a merge changed; `build` and `test` are untouched.

> **Scope note (2026-08-27).** This file stays **narrative**: what changed here, in
> sequence, in prose. The **machine-checkable** record of what is shared across the site
> family now lives in `PORTS.md` at the repo root: an applied-to matrix (improvement by
> repo), one dated port card per improvement, and `scripts/sync-check.mjs` to prove a
> site's canonical copies have not drifted. Something that needs to be _checked_ belongs
> in PORTS.md; something that needs to be _understood in sequence_ belongs here. Entries
> below may reference a card number.
> _2026-10-03 - Resync `generate-llms-full` with starter card 81 (site identity from `brand.config.json`)._

Tooling only, no site behaviour change, no workflow edited, and `public/llms-full.txt` is NOT regenerated here. Three marked files copied byte for byte from the starter (card 81, part 1): `scripts/generate-llms-full.mjs` and the new `scripts/lib/site-identity.mjs` and `scripts/lib/site-identity.test.mjs`. The script now resolves the site name and URL from env, then `brand/brand.config.json` (`Stone Steps 50K`, `stonesteps50k.com`, already real), then the old placeholders, so it no longer writes `Studio Starter` and `example.com`. Part 2 of card 81 (`audit-studio` shared field consts) is not adopted yet. Open problem: the live `public/llms-full.txt` and `public/llms.txt` are still the 6,118-byte starter placeholder text, and a regenerate run only produced a 327-byte stub because the script queries starter content types (`service`, `processStep`, `project`, `leadMagnet`) that hold no Stone Steps content; the committed file was left untouched until the script gets a Stone Steps content query. `sync-check` against the starter went from 85 same, 1 drifted, 1 missing to 88 same, 0 drifted, 1 missing (89 marked files): the only remaining one is `src/lib/scriptAccent.ts`, missing in the starter.

_2026-10-03 - Impeccable audit polish: text floor, tap floor, sponsor grid, map arrow._

Fixes from the Impeccable design audit of the live site (verdict: polish only). Measured on a local build against the live site at 390px. Tap targets under 44px high on `/`: 17 to 0; on `/course/`: 30 to 1 (MapLibre's 24px attribution toggle, which keeps its look and gets a 44px hit area from an invisible `::after`, so a geometry scan still lists it). Text under 11px: 2 groups to 0 on `/` and `/course/` (1440 had 3). Mobile home height 13,369px to 13,070px. Console on `/course/`: the `Image "course-arrow" could not be loaded` warning is gone (only headless-GL performance notices remain).

- Text floor is the documented 11px (DESIGN.md). Raised: `.clock--inline .clock__lbl` 10px, `.ctease__scale-label` 10px, the map pin captions (`.ctease__pin i`, was clamp 9.3 to 10.9px), `.prose-blockquote cite` 10.4px, `.source-flag` 9.9px, and MapLibre's scale bar 10px. The audit's "9.6px ft/mi/loops/th" stat suffixes are a detector false positive: `StatsCounter` sets them at 0.6em of a 52 to 80px figure, so they render at about 31 to 48px.
- Tap floor: `.menu-trigger` min-height 44px; `.foot-link` padding grows below 48rem; a new `.tap-pad` / `.tap-pad-lg` utility (globals.css) pads INLINE links in prose, the record board names, the footer small print and "Get directions" without moving any line; the course map bar, loop chips, scrubber slider and MapLibre zoom stack reach 44px at 640px and under.
- `SponsorPatches`: two to a row below `sm` (a 2x2 for four sponsors), the original centred flex row from `sm` up.
- `course-arrow`: the icon is now supplied by `map.setMissingStyleImageResolver`. The first attempt, a `styleimagemissing` listener, did nothing: MapLibre 6.x fires that event only after the resolver has had its chance and ignores images added by listeners.

Judgement calls (conservative, easy to revert): (1) the pin captions and scale label grow to exactly 11px to 11.5px, not larger; (2) in-prose links get invisible hit-area padding rather than a visual change; (3) the home page keeps its elevation chart and terrain list: both are Sanity page-builder sections on `/` and `/course/`, so replacing one with a link is a CMS edit (remove the section from the home page in the Studio), not something to hide in code; (4) the "Earlybird pricing (2008 registration fees!)" note is Sanity content seeded from the director's own line (`scripts/seed-pages.mjs`, 2026-09-11), so it is left for Nathan or Dave to reword in the Studio, not changed here; (5) the TBC schedule rows are honest placeholders and stay.

_2026-10-03 - Rewrite `public/llms.txt` and `public/llms-full.txt` for the race._

Content only, no code or workflow change. Both files still carried the starter's interior-design text (`# Studio Starter`, example.com links, a consultation price), which is false for a trail-run site and was being served to AI crawlers. Replaced with the Stone Steps 50K and 27K Trail Run, written only from the live pages (home, course, records, results, contact, privacy) and linking only URLs that return 200. `llms:full` is not safe to run on this site (see `docs/agent/seo.md`), so both files are hand-maintained.

_2026-10-03 - Resync `scripts/sync-check.mjs` with starter card 80._

Tooling only, no site behaviour change, no workflow edited. The marked `scripts/sync-check.mjs` is copied byte for byte from the starter (card 80): its directory walk now skips `_worktrees/` as well as `.claude/worktrees`, so a worktree under `_worktrees/` no longer shows up as a second copy of every marked file. CI only runs the self-check (`node scripts/sync-check.mjs` in `ci.yml`), so this is safe to merge before or after the starter PR. `sync-check` against the starter went from 81 same, 4 drifted, 1 missing to 82 same, 3 drifted, 1 missing (86 marked files): the fixed drift is `scripts/sync-check.mjs` itself, and the remaining ones are the three `tests/*.spec.ts` files and the missing `src/lib/scriptAccent.ts` noted in the entry below.

_2026-10-03 - Resync with starter cards 77, 78 and 79._

Tooling only, no site behaviour change, no workflow edited. Five marked files copied byte for byte from starter `main`: `src/lib/preview-morph.ts` and `.test.ts` (card 77: the draft-preview morph keeps the reveal-state classes `is-visible`, `is-drawn`, `is-revealed`, `is-staggered`), `src/lib/preview-stega.ts` (card 78: exports `RUN_SOURCE`) and `src/lib/redirects.ts` and `.test.ts` (card 79: redirect destinations keep `?query` and `#fragment`; the self-redirect guard compares paths). `astro.config.mjs` only calls `buildRedirectMap`, whose signature is unchanged, so no site-side edit. `sync-check` went from 8 drifted to 3 drifted: the remaining ones (`tests/a11y.spec.ts`, `tests/reflow.spec.ts`, `tests/smoke.spec.ts`, which import `@playwright/test` instead of the starter's `./fixtures`) and one file missing in the starter (`src/lib/scriptAccent.ts`) predate this resync.

_2026-10-03 - Scripts tests run in CI (starter PR #68 wiring)._

Tooling only, no site behaviour change, no workflow edited. `ci.yml` and `deploy.yml` call `npm run test:unit`, never `check:full`, so the `test:scripts` specs added in PR #70 ran only locally. `test:unit` now ends with `&& npm run test:scripts` and `check:full` no longer chains it, so the specs run exactly once and in CI.

_2026-10-03 - Playwright Sanity images come from a disk cache (starter PORTS.md card 75)._

`tests/fixtures.ts` is new (marked, byte for byte from the starter) and `a11y`, `reflow` and `smoke` now import
`test` and `expect` from it, so `cdn.sanity.io` images are fetched once and then served from
`node_modules/.cache/test-images/`; the three specs differ from before only by that import line, and
`reduced-motion`, `a11y-dark`, `contrast` and `rebind` are untouched. The `e2e` job in `ci.yml` gains one
`Restore the test images` `actions/cache` step after `npm ci` so the shards share the folder between runs. Test
tooling only, no site behaviour change. The three specs and `fixtures.ts` are now `SAME` in `sync-check`.

`/course`'s strip: on a phone the weather glyphs now sit over every other bar (the same columns the year labels show) at 1.5rem, because 23 at 12px pitch read as a smear. Desktop is unchanged; every year is still in the tooltip and the sr-only table.

_2026-10-03 (live forecast) — Race week shows a real forecast for race morning._

`/api/forecast?date=` (SSR, `src/pages/api/forecast.ts`) has the Worker fetch Open-Meteo's forecast for The Oval
(same coordinates as `scripts/lib/weather.mjs`), cache it an hour in the Workers cache, and return the numbers plus
two sentences from the pure `src/lib/forecast.ts` (tested). The date is limited to today..+15 days, which also
bounds the cache to sixteen keys. Browsers only ever call our own route, so no CSP change. `ForecastLoader.astro`
(rendered by `Countdown.astro`) runs only in race week, keeps the answer in sessionStorage for 30 minutes, and fills
`[data-forecast]` slots: a one-liner under the hero clock and a fuller block (forecast, advice, fetched time) above the
history-based pack list on /course. Any failure leaves the slots hidden, so the history version is the fallback.
The forecast day wears the same animated glyph as the strip (`forecastIcon()`; rain drops only when the forecast calls rain likely): `ForecastLoader` renders one inert `<template>` per glyph and clones the one the API names. There is no rebuild dependency: the route and loader are runtime, and the clock's race-week state is re-evaluated every second client-side.

_2026-10-03 (race week + pack list) — The hero clock knows it is race week; /course says what to pack._

`packList()` in `src/lib/raceWeather.ts` computes three lines (the start, the afternoon, underfoot) from the
same baked record as the strip, so it moves when a new year is baked; thresholds are tested. `RaceWeather.astro`
renders them under the chart as `#pack`. `Countdown.astro`: inside 7 days of the gun the title reads "Race week,
gun time in" (both variants) and the hero clock shows a "what to pack" link to `/course#pack`. Server-rendered and
re-checked every tick, so a page open since the week before flips by itself, and `setWeek(false)` runs when race
day starts. The live forecast is the entry above this one.

_2026-10-03 (weather icons) — Each race-day bar wears an animated weather glyph._

`/course`'s weather strip draws a small SVG above every bar, picked from that day's WMO code by
`iconKind()` in `src/lib/raceWeather.ts` (same bands as `conditionLabel`, unit-tested): sun, partly
cloudy, overcast, drizzle, rain, snow, storm, fog. Component: `src/components/race/WeatherIcon.astro`
(CSS keyframes only, no JS: turning rays, drifting cloud, falling drops, storm flash). Placement and the
reveal fade live beside the other `.wx__*` rules in `globals.css`; `--wx-sun` is the one new token.
Loops pause until the strip is revealed and stop under reduced motion. The glyphs are decorative
(`aria-hidden`); the sr-only table still carries the conditions. Data and the `/course` reveal are unchanged.

_2026-10-03 (cleanup) — The old home-page map still is deleted._

`public/course-poster*.{avif,webp}`, `scripts/data/course-poster.json` and the `map-poster` npm script are gone;
nothing imported them since the live plate replaced the picture. `scripts/capture-map-poster.mjs` stays, because
`npm run map-region` runs it. To bring the old still back, restore those files from git history (7464486^).

_2026-10-04 - Parity files resynced with the starter (starter PORTS.md card 74)._

Tooling only, no site behaviour change. `scripts/page-parity.mjs` was replaced with the starter copy (it gains an optional `--exclude` / `PARITY_EXCLUDE`; no flag means nothing is excluded) and `scripts/lib/parity-glob.mjs` plus its spec `scripts/lib/parity-glob.test.mjs` were added, all byte-for-byte PORTABLE copies. New `test:scripts` npm script (`node --test scripts/lib/*.test.mjs`), chained at the end of `check:full`; `test:unit` and every workflow are untouched. `sync-check` against the starter: 82 same, 1 drifted (`page-parity.mjs`) before, 85 same, 0 drifted after. The remaining `MISSING-IN-STARTER` on `src/lib/scriptAccent.ts` is unrelated and was left alone.

_2026-10-03 (later) — Home map plate shows two loops, not seven laps._

Laps of one kind are the same run again, so the lap chips are replaced by two loop cards (long
5.3 mi, run four times; short 3.2 mi, run three times). The runner alternates between the two
loops, and the elevation strip, mile tag and `/course?loop=` link follow the active loop. The
lap data in `src/lib/courseTeaser.ts` is unchanged; the band uses the first long and first
short lap. The intro copy lives in Sanity (Home Page, block `course-poster-1`); it was updated and
published to the two-loop wording the same day.

_2026-10-03 — Home page: the course map band is a live plate, and three bands stop hugging the left edge._

**`CoursePosterBand` is rebuilt.** The screenshot of the 3D map (busy, low contrast, nothing to do)
is replaced by an inline-SVG survey plate drawn from the recorded GPS run
(`src/lib/courseTeaser.ts`, tested in `courseTeaser.test.ts`). The route draws itself on scroll;
a runner then does the race (long, short, long, short, long, short, long), with lap chips, an
elevation strip and a live "Mile N, X ft" tag following along. Hover a chip or the plate and the
runner takes that lap or point; a click opens `/course?loop=N&mile=M`. The plate shows two routes,
not seven (laps of one kind overlap to within GPS noise), and states published miles and recorded
low/high only, never GPS climb, which disagrees with the race's published figure. No new
dependency, no schema change (same section type and fields). Reduced motion: no draw-in, no tour;
chips and hover still work. The baked poster assets are now unused (PENDING 0e).

**Race-day clipboard, record board and Facebook card fill the column from `lg`.** They were
width-capped and hung off the left edge, leaving the right half of each band empty (the 2026-09-18
left-edge decision, reversed by Nathan). Clipboard: heading and parking note left, board right.
Record board (home and /records, `Dynasties`): `board--wide` lays four rows out as two halves, 50K
left and 27K right. Facebook card: full width, copy left, three promises as pinned slips right.
Phone layouts unchanged.

_2026-10-03 — Claude Code setup adopted from the starter (starter PORTS.md card 71)._

Added `.claude/settings.json` (tracked deny rules for `git reset --hard` and force pushes, Bash and PowerShell forms) and `docs/claude/family-conventions.md` (the shared "Code conventions" and "Working with Claude" text), both byte-for-byte copies marked PORTABLE. CLAUDE.md lost its own copies of those two sections (about 17 lines) and now imports the shared file with `@docs/claude/family-conventions.md`; the two repo-specific deltas (images doc pointer, `ui-verification.md` pointer and the light-and-dark screenshot rule) stay as a short list beside the import. No code or site behaviour changed.

_2026-10-03 — CI is parallel, sharded and builds once; Lighthouse is path-filtered (starter PORTS.md card 70)._

Before: `ci.yml` was two serial jobs, the site was built twice per run (the `build` job, then Playwright's `webServer`) and the Playwright browsers were downloaded fresh every run. Now `static` and `site` run in parallel, `site` builds once and uploads `dist/client`, and `e2e` runs Playwright in 3 shards (`--shard=N/3`, `PLAYWRIGHT_SKIP_BUILD=1`, browsers cached by Playwright version via `actions/cache@v6`). `build` and `test` are cheap aggregator jobs and are REQUIRED status checks in this repo's ruleset, so those names stay and `ci.yml` has no path filter. `playwright.config.ts` (PORTABLE) was replaced with the starter's copy; its only change is the `PLAYWRIGHT_SKIP_BUILD` switch in `webServer.command`. `lighthouse.yml`: PRs run only when score-moving paths change (`src/**`, `public/**`, `scripts/serve-dist.mjs`, `lighthouserc.json`, `astro.config.mjs`, package files, the workflow) and audit one URL per template (`/`, `/course/`, `/results/`, `/results/2025/`) via `--collect.url`; the weekly cron keeps the full six-URL list. The `env:` block, `lighthouserc.json` and its assertions are untouched. Deliberately NOT done: re-adding a `push` trigger to Lighthouse (removed 2026-09-12 to save Actions minutes on this private repo). `visual.yml`: the pull_request trigger got the same `paths:` as push. `npm ci --no-audit --no-fund` everywhere.

_2026-09-30 — Reduced-motion reset: transitions are `0s`, not `0.01ms` (starter PORTS.md card 61)._

The global `prefers-reduced-motion: reduce` reset gave every element a 0.01ms
transition (`transition-property` defaults to `all`), and WebKit never finishes a
10-microsecond one, so they pile up at progress 0 holding old values. Now
`transition-duration: 0s` plus `transition-delay: 0s`; animations keep 0.01ms so
`animationend` still fires. Nothing here listens for `transitionend`. Added the
PORTABLE `tests/reduced-motion.spec.ts` and put it on the `webkit-iphone`
project's `testMatch` (`playwright.config.ts` replaced with the starter's copy).

_2026-09-29 — `astro dev` on Windows: `@sanity/astro`'s dedupe alias repaired (starter PORTS.md card 60)._

`@sanity/astro`'s dev-only `sanity:module-dedupe` Vite plugin aliases `sanity` and
`styled-components` to `require.resolve('<pkg>/package.json').replace(/\/package\.json$/, '')`.
The regex matches a forward slash only, so on Windows `sanity` is aliased to its
`package.json` file and any dev run that reaches the optimizer dies with
`[MISSING_EXPORT] ... is not exported by "node_modules/sanity/package.json"`. `astro build`
never loads the plugin, so CI and production never saw it. Ported from the starter (which
took it from reid-design-site, PR #48): `src/lib/sanity-dedupe-alias.ts` (PORTABLE) plus its
node:test spec (10 tests), wired into `vite.plugins` in `astro.config.mjs`. Do not remove it
and do not use `SANITY_ASTRO_DISABLE_MODULE_DEDUPE=1` (the Studio then fails to hydrate).
This repo did not reproduce the crash before the port: its `optimizeDeps.exclude` had
`sanity` in it, which skipped the pre-bundle that trips the bad alias. That exclude was a
workaround for the same bug and had a known cost, the embedded Studio not hydrating under
`npm run dev` (`react/compiler-runtime ... does not provide an export named 'c'`). With the
alias repaired the exclude is dropped (`['@sanity/ui', 'styled-components']`, same as the
starter) and the Studio hydrates in dev; `astro build` output is byte-identical either way.

_2026-09-23 — Build reads go through the CDN; a failed fetch fails a production build._

Ported from fbcm (`897cec9`), a sibling repo in the same family that hit the failure
first: `src/lib/sanity.ts` had `useCdn: !readToken`, on the belief that the CDN
rejects token-based reads. It does not; the API CDN has accepted authenticated
requests since API version 2021-03-25. With a token in `.env`, every LOCAL build
was reading the uncached API instead of the CDN, and a day of agent-heavy local
builds (parity rebuilds, Playwright webServer builds) can spend a large fraction
of a Sanity plan's monthly API quota this way while CI, which carries no token,
stays on the CDN throughout. Fixed here the same way: `useCdn: true` unconditionally
for the published build client, and `sanityFetch`'s catch now throws instead of
returning the fallback when `import.meta.env.PROD`, so a quota block or an outage
fails the build rather than shipping placeholder content in production. The dev
warn-and-fallback path, and the no-project-configured fallback (so a fresh clone
still builds with nothing set), are both unchanged. This repo has no separate
preview/draft client in `sanity.ts`, so only the one client was touched.

_2026-09-18 — The weather strip stops needing a hand each November._

The one yearly touch left on the site was the race-day weather: a committed list of dates and a committed bake. Nathan asked for it to be automatic, since the race date sits on The Race document months ahead. `scripts/weather-sync.mjs` now does two things. With `--record` it reads The Race's date and, once the day is six days past (ERA5's publication lag) and not on file, writes a `raceDay` document, which is the durable memory for the year after Dave moves the date on. By default it merges the committed dates with those documents, fetches only the years the baked file lacks, and rewrites it, failing soft if the archive is down. The results-import workflow runs both daily through October and November and rebuilds when the bake moved; the deploy bakes before every build so the live site is never behind the data. The decision rule is shared in `scripts/lib/weather.mjs` and pinned by `src/lib/race-day-due.test.ts`. Proven by deleting 2025 from the bake and watching the sync restore it byte for byte.

_2026-09-18 — A field description is for the editor typing into the box, not the maintainer who added the field._

The edition-number field on The Race read "The 2026 race is the 24th running, confirmed by
David Corfman. Count it off the archive rather than the RunSignUp blurb: /results holds 2003
through 2025 with no year missed, so 2026 is the 24th. The RunSignUp listing still says
23rd." Every sentence of that is true, useful, and wrong for the place it was in. It is a
maintainer's note wearing an editor's hat, and it started going stale the day it was
written. Roughly a quarter of the 406 descriptions in the schemas read the same way, worst
in the race's own types: years, people's names, "verified from", "it used to", arguments for
why the field exists, and file paths an editor cannot open.

**The rule from here on.** A description answers, in one or two plain sentences and about
140 characters at most: what to put in this box, in what format, with an example where the
format is not obvious, where it shows on the site, and what happens if it is left blank.
Nothing else. No years or dates, no names, no provenance ("verified from", "confirmed by"),
no file paths, no history of the field, no argument for why it exists, no warning about what
other code derives from it. Site copy rules apply, because editors read these: no em-dashes,
no AI-tell vocabulary, plain and specific. The edition field now reads "Which running of the
race this is, as a number. Shown as an ordinal on the site, for example 24 becomes 24th."

**None of the knowledge was thrown away.** Every sentence removed from a description moved
into a `//` comment directly above its `defineField(`, where maintainers read it and editors
never see it. Those comments keep the house voice and may keep their dates and names. The
provenance note in race.ts's own header was rewritten to describe this split rather than the
old one.

64 descriptions changed across 16 schema files. The audit that flags a description for
narrative words or for running past 140 characters went from 115 to 69; the race's own
schemas went from 39 flags to 3, and those three are instructional text that merely mentions
RunSignUp or runs a few characters long. Descriptions are Studio-only strings, so nothing
the site or the generated types depends on moved: `npm run typegen` produced no diff in
`src/lib/sanity.types.ts` and `npm run parity compare` stayed 31/31.

_2026-09-18 — The home page's LCP has a second of margin, and the reason it did not was never the stylesheet._

For two PRs running, the Lighthouse LCP gate on the home page flapped at 4.6 to 4.7s in CI against a 4.5s budget, on changes that never touched the hero. Blocking one resource class at a time showed what the model was charging against the wordmark on the phone profile: the mud masks (0.9s), the React islands (0.75s), the hero photo (0.3s) and the fonts (0.2s), because Lantern's pessimistic graph holds every request that starts before the observed paint. Four changes: the masks are written as 64-entry palettes with the phone hero mask at 560px wide (138KB to 48KB, no visible difference under the grain), the hero photo is AVIF at quality 45 (164KB to 99KB, compared at 2x), the second and third hero slides render without a src and get it a second after load (lazy did nothing, a stacked slide is in the viewport), and the phone menu hydrates on idle instead of client:only, which the file had said was impossible and is not with the pinned React and Radix set. Locally: FCP 2.2s to 1.88s, LCP 3.98s to 3.23s, performance 0.85 to 0.92, CLS 0.

_2026-09-18 — One column, and one split, on every band._

The complaint was that section titles and the objects under them do not start at the same
place, and that it reads as unfinished. Measured at 1280 it was true in three different
ways, so the fix is three rules rather than one.

**Every two-column band now declares the same grid.** Seven components carried five
splits:
1.1fr/0.9fr with a 40px gutter on the page header, two equal halves with a 76.8px gutter on
ImageText and FounderSection (and at `md`, not `lg`), plain halves with 40 on the parks
band, 1.35fr/1fr with 48 on the contact band, 1.15fr/0.85fr with 40 on the punch card. The
seam between the words and the picture therefore landed at 720, 678, 660, 752 and 749 on
five consecutive scrolls. `.split` and `.split--media-first` in globals.css are the one
definition now, and the ratio chosen is the page header's and the course features' own
1.1 : 0.9 with a 2.5rem gutter, because those two already agreed with each other, they
appear on the most pages, and the split gives prose about a 65-character measure at 1280
while leaving a picture 536px. The picture column is always the narrow one, whichever side
it is on, so the seam is now 720 with the picture on the right and 600 with it on the left,
and a band that flips sides is recognisably the same band flipped.

**Three objects that were centred now sit on the column's left edge.** The race-day
clipboard on the home page was `mx-auto` at every width, so a 736px board floated at x=272
under a heading at 24 while the identical clipboard on /results/2025 sat at 24. The
community notice was centred at x=285, with its own heading at 336. And the cut-out race
director was centred inside his column, at 815 on the home page and 748 on /contact, while
every framed photograph on the site started at the seam. All three are left-anchored from
`lg` up and left centred below it, where the card is the column and there is nothing to
align against. The notice keeps its width cap and its tilt; the cut-out keeps its size, and
the pool of ground it stands on travels with it through two custom properties rather than
staying behind in the middle of a column the photograph no longer fills.

**The home page's map still joins the content column.** `CoursePosterBand` set its own
72rem box inside the page's 82.5rem one, so its heading began at 88 and its picture ran 88
to 1192 between an elevation chart and a ticket board that both ran 24 to 1256. It takes
`max-w-content px-6` like everything else, and the still is a full-column object the way
the live map is on /course. One consequence is recorded in `docs/PENDING.md`: the band
renders 1232px wide now and the poster's 1x rung is still baked at the 933px the capture
used, so it wants a re-run of `npm run map-poster` at some point.

After the change every section heading on /, /course, /records, /contact, /results,
/results/2025, /runners/* and /404 starts at x=24 at 1280, every full-width object spans
24 to 1256, every narrower object starts at 24, and every two-column seam is one of two
numbers instead of six. Parity was recaptured for all 30 pages that inline the stylesheet
(studio does not), and the layout-variants gate was untouched: it watches the gallery,
values and dynamic-list grids, none of which are two-column bands.

_2026-09-17 — Material and typography on the five bands that were still template._

Tier 3 of the design pass, and the brief for it was light touches: **no new objects**.
The site already has as many as it can carry (GearBand's note has the count argument), so
nothing here becomes a thing from the race's world that was not one already. What changed
is stock, size and ink on the five places that still read as a starter kit with a good
palette dropped over it.

**The numbers row.** Four figures under the ticker, and the one band on the home page
that still looked like a widget: rust numerals in a row over a black hairline, with the
unit in the forest green, a hue that does no other typographic work anywhere on this site.
The numeral is the page ink now, set three steps larger and carrying `.display` rather
than `font-display`, which is the difference that matters: the class hands it
`--display-shadow`, so it takes no echo on the cream page (dark lettering, where an offset
thickens the letterforms) and the hard offset on bark (cream lettering, where the offset
is a real shadow). Same call the archive year on /results made this morning, from the same
token. The rust moves to the unit, where the second ink does what it does everywhere else:
rank a small mark under a big one. And the rule above each figure is the tickets' dashed
tear line instead of 2px of `--plate-edge`, which was a black hairline on a near-black
page in dark mode and therefore not there at all.

`statSection` has carried an optional `heading` field since it was written and
`SectionRenderer` threw it away; it is rendered as `.section-label` now, the outlined
display word the other content bands wear. No schema change, and a band with nothing typed
renders exactly as it did.

**The two plain lists stay plain, and now they match.** CourseFeatures keeps its numbered
list, and the numerals move from 14px, where they ranked under the body copy beneath them,
to a size that reads as a marker. GearBand's four labels go from `text-h5` to the
features' `text-h4`: the two lists sit five hundred pixels apart on /course, do the same
job, and were set at two different sizes for no recorded reason. The course photograph
takes `--lift-ground-lg` instead of `--lift-lg`: it sits on the page, not on a plate, so
its black offset had been invisible on bark while the plate button below it kept a shadow.

**The weather strip gets stocks.** A dry year was `--foreground` at 62%, which resolves on
the cream page to a flat neutral grey, the one colour nowhere else in this palette, two
dozen times in a row. Dry years are bark now and wet ones rust, both under the paper
grain, which meant lifting the body's noise tile into a `--paper-grain` token so there is
still exactly one grain on the site and no new asset. Two forks the file explains: the dry
stock flips with the theme (bark on bark is a hole), and the grain has to be INVERTED on
the cream page, because the tile is black noise and screening black is a no-op. The axis
and the year labels go to 13px from 48rem, which is the width where the columns have room
for it; the phone keeps 11px and its every-other-year rule. And a rain year's label is set
in the second ink, so "which years did it rain" is answerable from the label row instead
of from a 6px foot you have to have read the key to decode.

**The records board gets a frame and nothing else.** The tables are exactly as plain as
the file's header promises, because the argument there is still right: forty rows of times
have to stay scannable. What changed is what they sit on. Each distance's panel goes on
the FAQ's recessed kiosk, the same `.kiosk` stock and the same inset shadow, so the page
called The records is finally on a board rather than floating on the band.

Reusing that object has one trap, and it was worth the second pass to find it.
`.kiosk :is(h1-h6)` paints every heading inside a kiosk in `--plate-ink`, and it is right
to, because on the FAQ every heading sits on an index CARD and a card is a plate. Nothing
on this board is a plate, so "Men 50K" came out cream on cream in the light theme and
near-black on bark in the dark one: the exact failure that rule was written to stop,
arriving from the other side. `.kiosk--records` takes its headings back to the page ink.

The big faint time moved onto the board with the rows, and per distance. It used to be one
mark for the whole section, derived from the 50K board alone, so the 27K tab printed a 50K
record behind a table headed Women 27K. An opaque board would have hidden it outright,
which forced the question early; each panel now prints its own record on its own board.
The ghost photograph stays on the band and still bleeds past the board's edge.

Nothing was added to the strike-in reveal Tier 2 gave the record board, on purpose: one
entrance animation of that weight per site.

---

_2026-09-17 — The names go on a board, results become the timing sheet, and the
contact page stops showing somebody else's map._

Tier 2 of the design pass. Three places on the site were doing a job an object would do
better, and one image on the site was not ours.

**The record board.** `src/components/race/RecordBoard.astro` is the one new object in
this tier, and everything it is made of already existed: the bark stock the footer and the
phone menu are cut from, the same Topo contours, the same `walk` field of prints, the
header sign's nail heads, and the hero wordmark's press re-timed. It is rows of
`{label, name, slug, time, year}` and nothing else; every caller derives its own rows from
the results archive, so the board cannot become a second opinion about who holds a record.
`Dynasties.astro` (the home page and the top of /records) was four text callouts under a
headline promising a board; it is the board now. A year page's winners were the same
information in a different costume, and they are on the same board.

It KEEPS ITS OWN STOCK IN BOTH THEMES, which is the one place it parts company with the
two boards it is made from. The menu and the footer follow the theme because they are
chrome and run the full width of the window; this sits inside a band, the way a ticket, a
punch card and a clipboard do, and DistanceTickets already settled what those do. On the
dark page the stock steps one value lighter rather than darker, because a hard offset
shadow only reads when the object is lighter than the shadow. The accent is re-pointed to
the gold on the board in both themes: `--heading-accent` is chosen against the PAGE, and
the rust measured 2.0:1 on bark, which would have set the times, the one thing anybody
reads a record board for, as dark red on dark brown.

The names are struck on one row after another as the board enters the viewport, on the
mobile menu's stagger. It cannot leave a row invisible: the resting state with no
animation is the finished row, the BaseLayout observer fires on sight and falls back to
showing everything where there is no IntersectionObserver, and the first frame of the
press is the name itself, ghosted and oversized, rather than nothing.

**The results pages.** A year page's title is a numeral, so it is struck on at poster size
(`headlineStamp` on PageHeader, the hero's press and its second pass of rust ink). The two
winners of each race went on the board. The age-group leaders and the full field went onto
the race-day clipboard, which is what a timing sheet was written on. The clipboard's sheet
is the page's own paper rather than the plate stock, deliberately: `.clip__sheet` inverts
with the theme, and inverting it here would have set the entire archive in cream on
charcoal and forced every link, age and place number on it to be re-coloured. Below the
small breakpoint the clipboard reaches into the page's gutter, because the board, the clip
and the sheet each take padding and stacked they cost the Name column 75px and started
wrapping names.

On the archive index the row stopped being one big link. A link cannot contain a link, so
while the whole row went to `/results/<year>` the two winners printed on it could not go
anywhere: it was the only page on the site that names a finisher and will not take you to
them. The year carries the destination now, and the names are links.

**The contact page's map.** The "coming from out of town" band showed a screenshot of
Google Maps uploaded to the CMS. `npm run map-region` bakes the same view from this site's
own map instead: `scripts/capture-region-poster.mjs` is a thin wrapper round the existing
poster pipeline, and the composition lives in CourseMapLibre's poster block beside the
course poster's. Flat, topographic, with The Oval, downtown and CVG pinned in the map's own
marker style; The Oval's pin is the first point of the recorded course rather than a
coordinate typed in. It renders in the home poster's ridge-cut frame.

Getting the page to USE it without a Sanity write is `src/lib/local-poster.ts`: a block
whose call to action sends the reader to Google Maps is a block about where things are, so
it shows this site's map. A rule about what the block says, not about which block it is,
so it survives a re-seed and stops applying by itself the day the CTA changes. A schema
field would have been cleaner in the abstract and would have shipped dark until somebody
ticked it. See PENDING for the content edit that retires the rule.

One wrinkle Tier 1 accepted came off with it: the outlined label in a half-width column is
now sized by its container rather than by the window, so a long eyebrow holds one line.

Two things cost time and are written down where they will be found again. The map is built
with `maxBounds` as a leash, and MapLibre enforces that by silently CLAMPING a camera
wider than the leash, so the first region capture asked for zoom 10.75 over three cities
and was handed 11.75 over the park with no error anywhere; `window.__poster.cam()` now
prints what the camera actually settled at. And a media query carries no extra
specificity, so the board's wide-screen row rules had to move BELOW the base rules they
override.

_2026-09-17 — One grammar: one heading system, one button family, one ground._

An audit of the live site found three heading systems running at once and one button style
left over from the generic starter this repo was forked from. All three came from the same
place: a starter default that nothing had to opt into, so it leaked onto every band that
did not explicitly opt out.

**Headings.** `SectionHeading.astro` shipped small tracked caps over a short rust hairline
as its DEFAULT, with the outlined display label behind a `labelDisplay` flag. The flag is
gone and the label is the default; the starter's branch is removed from the component
rather than left dormant. The rule now is the one the rest of the site is built on:
a SELF_CONTAINED band is an object and wears the trail blaze (a ticket rail, a schedule
clipboard, a page header, the sign at the finish); a CONTENT band is a stretch of the page
and wears the outlined label. `ImageText`, `ContactBand` and `CoursePosterBand` each drew
their own eyebrow, which is how a page ends up with four of them without anyone deciding
to add one; all three now draw `.section-label`, the same rule the others use.
`ContactBand`'s headline came up from text-h3 to text-h2 with it, because under a label set
at display scale a 32px line read as a caption to its own eyebrow. Editors' eyebrow text is
untouched everywhere.

`CommunityBand` keeps its own label on purpose. That eyebrow sits INSIDE the pinned notice
card rather than at the top of the band, so it belongs to the object, like the "Race
director" label inside the parks band.

**Buttons.** `CtaLink.astro` resolved a Sanity link to a bronze pill or an outlined bronze
link. Every button this site draws is a sign plate, and most callers had already worked
around the mismatch by passing `class="btn-plate"`, which won because `.btn-plate` is
unlayered and Tailwind's utilities are not. The two callers that had not — the "Ask a
question" buttons on /course and /contact — were the only outlined buttons left anywhere.
The variants now map onto the plates: primary is the rust plate, secondary the cream one.
There is no third, un-plated variant, so an outlined button cannot render. The base class
list lost the padding, radius, size and weight utilities it was carrying, because the plate
overrode every one of them; what is left is the 44px tap target, the focus ring and the
press easing.

**Ground.** The results archive, the year pages and the runner pages were the only stretch
of the site that could have belonged to someone else's build: a bare eyebrow and a title on
flat background, a smaller headline than /course or /records, no walk of prints, no rule
under the band. All three now open with `PageHeader`, the same object every other inner
page opens with, so they cannot drift from it again. `PageHeader` gained one prop,
`eyebrowHref`, because a year page's eyebrow is also the way back up to the archive.
Nothing was added below the band: the tables are the job of those pages and they stay
plain, the same reason the records boards sit on plain surface.

Verified in both themes at 1280 and on a Pixel 7 profile, on /, /course, /records, /results,
/results/2025, /contact, /404, /styleguide and a runner page through `wrangler dev`. Every
parity baseline was re-captured: the inlined stylesheet changed on all 31 routes because
four utilities are no longer generated, so no page could have passed unchanged.

_2026-09-17 — The records board shows only what a finish can prove._

The five transcribed 27K records dated 2010 to 2014 came off the board. Dave wrote that the 27K began in 2015, and none of the five (Brian List, Paul Odipo, Daniel Campbell, Daniel Heffernan, Charles Lowery) matched any result on file by name or by time, in any year or either distance (PENDING 1j had the full test). `scripts/retire-27k-records.mjs` backed them up to `scripts/data/retired-27k-records.json` and deleted them, along with the four athlete documents that existed only to be referenced by them; Charles Lowery stays because he has a 50K finish. The `recordEntry` collection is now empty, so every row on /records and every holder in the home page's records band derives from a result. The men's 27K record is David Riddle, 1:59:32, 2017. The merge logic that carries a transcribed record is unchanged and documented as dormant: the type remains for a record with evidence and no result, which none of these were. The seed no longer creates transcribed records at all.

_2026-09-13 — A Studio publish reaches the live site._

The publish webhook had been configured since 2026-09-08 and had never delivered once. The cause was one missing word: the `Authorization` header carried the GitHub token on its own, with no `Bearer ` in front of it, so GitHub answered 401 every time. Everything else about the hook was already right. Fixed in the Sanity manage UI and proven with a forced revision, which produced `repository_dispatch` runs in seconds and deployed.

The reason it took five days to find is worth keeping. The 2026-09-08 test wrote a document's existing value back to itself and concluded from the silence that nothing was being delivered. Sanity does not bump `_updatedAt` for a patch that changes nothing, so that test could never have fired the hook whatever the header said. A test that cannot fail for the reason you are testing is worse than no test: it produced a confident, wrong diagnosis that sat in `docs/PENDING.md` as fact. Closes PENDING 1f.

_2026-09-06 — The starter catches up: Sanity phase 1, the family test standard, and two workflows harvested from the retiring church starter._

The starter had become the odd one out. It is structurally the canonical source (57 files carry the `PORTABLE` marker, PORTS.md has 44 cards, every client repo's `scripts/sync-check.mjs` diffs against it), but its stack and its gates were older than the sites it governs.

**A — Sanity phase 1** (PORTS card 10). `sanity` 6.4.0 to 6.9.1, `@sanity/vision` to 6.9.1, `@sanity/ui` 3.3.5 to 3.5.4, `@sanity/client` 7.23.0 to 7.26.2, `@sanity/visual-editing` 5.4.5 to 5.7.3 in both `dependencies` and `overrides` (npm refuses the whole install with EOVERRIDE otherwise), `@sanity/preview-url-secret` 4.0.8 to 4.1.5 (5.7.3 and 6.9.1 both want ^4.1.2, and 4.0.8 would nest a second copy). Stops at 6.9.1 deliberately: 6.9.2 is a PATCH release that crosses to `@sanity/ui` 4, which is a real migration. `@sanity/icons` stays on 3.x hoisted and the `sanity-plugin-utils` 2.0.6 override stays pinned. The same set is already human-verified in a signed-in Studio on presacademy, reid-design-site and mas-monograms. Verified here: exactly one `@sanity/ui` and one `styled-components` on disk and in the lockfile, one `errors.md#` bundle, typegen byte-stable, parity 10/10 after re-capture (the Studio's vendor CSS chunks moved; no page content did).

**B — The family test standard** (new PORTS card 35). The repo had `ci.yml`, `deploy-staging.yml` and `publish-due.yml`, no Playwright, no Lighthouse, and a CI job that ran typegen, build and the unit tests only. It now runs the family's whole gate: `astro check`, eslint, `prettier --check`, unit tests, `check:links`, the four Playwright suites on chromium and a WebKit iPhone profile, and a separate `lighthouse.yml` with an explicit url list and accessibility as a hard gate at 1.0.

Turning gates on for the first time is where the value was. `astro check` reported **222 errors**, and 163 of them were one bug: `sanityFetch(query, {}, null)` let TypeScript infer `T` from the empty fallback, so every page helper resolved to `Promise<null>` and every property read downstream was "does not exist on type 'never'". Two overloads on `sanityFetch` name what an untyped GROQ projection actually returns. The rest: `modules/` was being type checked in place when it is staged by design; nine components each redeclared a narrower image type than the projection returns (one shared `SanityImageObject` now); four hand-authored "U7" projected block types had drifted from the generated ones, which was a TODO the type check closed; a patch-builder interface that made `.setIfMissing(...).commit()` uncompilable; a spacer-divider branch testing for a variant the schema has never offered.

`check:links` found **135 broken internal links across ten pages**, all one cause: the nine opt-in module routes were treated as visible-unless-switched-off, like core sections, so a fresh clone rendered a footer and a nav full of links to routes it never builds. `getSectionVisibility` now has two rules, one per kind of route.

The Playwright suites found three real bugs on their first run: two region landmarks with the same accessible name on `/privacy`; `text-foreground/60` under 4.5:1 in two places; and every `<select>` on `/contact` with no focus indicator at all on Safari and iOS, because a Tailwind `focus:ring` is a box-shadow and WebKit drops box-shadow on native form controls. Chromium showed nothing wrong for that last one, which is the argument for running the sweep on both engines.

The format pass was verified with `npm run parity`, not by eye. A prettier pass can silently eat a meaningful space in an Astro template, and the one apparent text difference turned out to be React's `<!-- -->` separator moving where the parity normalizer collapses whitespace; the real `dist/client` HTML still reads "How did you hear about us? (optional)".

**C — Harvested from `ncs-church-starter`** before it is retired as a second library of record: `sanity-backup.yml` and `uptime.yml`, in the church starter's template stance (gated, schedule commented out, project id and origin read from repo variables) with the fixes the client repos had already earned folded in, encrypt-before-upload and the `--project-id` flag. The church-specific schema types were deliberately not taken; that is a separate decision.

---

_2026-08-28 — The Squarespace-grade editor: Astro 7, Sanity 6.4, embedded single-package Studio, live preview, in-canvas section controls._

The template takes the whole modern stack its descendant presacademy pioneered, so every future site is born with it. Four phases, each gated before the next.

**A — Framework upgrade.** Astro 6.3 to 7.2, `@astrojs/cloudflare` 13.5.5 to **14.2.4 exact** (the last release whose wrangler peer range fits the pin below), `@astrojs/react` 6, `@astrojs/mdx` 7, `wrangler` pinned `~4.110.0` (PORTS card 14), react/react-dom/react-is pinned **exact** 19.2.7 (card 13), and the `overrides: { vite: "^7" }` pin removed (it broke Astro 7's prerender step). `scripts/with-workerd.mjs` is now wired into `npm run build` (card 1), so the Windows prerender crash is handled rather than merely documented. Plus `session: false` in `astro.config.mjs`, `nodejs_compat` in `wrangler.jsonc`, `assets.not_found_handling` removed, and deploy switched to `wrangler deploy -c dist/server/wrangler.json`. Adapter 14 splits the output: `dist/client` is the static site, `dist/server` the SSR bundle.

Parity baselines were re-captured. Every diff across all nine routes was categorized first, and all of them fell into four framework-caused classes with nothing structural left over: the `<meta name="generator">` version string; `<astro-island uid="...">` (a generated identity, same family as the `prefix` the harness already normalizes); inline `<script>` and `<style>` bodies (esbuild and lightningcss changed their output); and whitespace inside text nodes (the Astro 7 compiler trims it). No class, id, aria, href, JSON-LD or text changed anywhere.

**B — Sanity 6.4 pin set and the studio fold.** The nested `studio/` package is **gone**. Schemas, structure and components moved to `src/sanity/`, the configs to the repo root (`sanity.config.ts`, `sanity.cli.ts`): one `package.json`, one `node_modules`. That is the real fix for the dual-module-tree crash that took presacademy's production Studio down on 2026-08-26 (card 10); `resolve.dedupe` is kept anyway as cheap insurance against a fork reintroducing a second resolution root. The Studio is now **embedded at `/studio`** through `@sanity/astro` and rebuilds with every deploy, so there is no hosted Studio to drift and no `studio:deploy` step; `sanity.cli.ts` deliberately omits `studioHost`/`deployment` so a stray `sanity deploy` cannot recreate the split. `buildLegacyTheme` (light-only, which left the Studio's dark mode all-white) gave way to `@sanity/ui`'s `buildTheme`; `apply-brand` now rewrites the Studio's two font stacks instead of a dozen legacy colour variables, and `brand.config.json`'s `studio.themeProps` became `studio.fonts`. `sanity-plugin-iframe-pane` retired in favour of the Presentation tool. CI lost its studio-prefix steps. Verified: exactly one `@sanity/ui` on disk, exactly one `errors.md#` chunk in the build, typegen byte-stable, standalone `npx sanity build .studio-dist` green, and the embedded Studio mounting in a real browser.

One markup change arrived with the refreshed lockfile and is unrelated to the fold: a newer react-aria inside `sonner` adds `data-react-aria-top-layer="true"` to the toaster region. After masking the framework-caused classes above, that attribute was the **only** residual difference on any page, which is what proved the fold itself render-neutral. Baselines re-captured a second time to absorb it.

**C — The preview stack** (cards 10 and 11). `src/lib/cms-preview.ts` (a second, runtime, draft-and-stega Sanity client, with this template's own enum fields seeded into `NON_STEGA_FIELDS`), `src/lib/preview-auth.ts` (a token fingerprint in the preview cookie, not the package's forgeable `'true'`), `/api/draft-mode/enable` and `/disable`, `/preview/live` (an SSE proxy over Sanity's listen API, never a poll), `/preview/[...slug]`, `PreviewLayout.astro` (chrome-less, forced motion end-states, the embedded-frame exit-button fix, and the click interceptor carrying this template's route map), `VisualEditingOverlay.tsx`, plus `src/sanity/resolve.ts` and a `PreviewNavigator` page list wired into `presentationTool`.

Because this template is page-builder-first, the four builder pages and every custom `page` doc preview in **full fidelity** through the same `SectionRenderer` the live page uses. The five bespoke pages (faq, contact, journal, privacy, 404) preview as their editable surface with a note saying so. No page-builder conversion was attempted: that is card 12 and a separate job.

Everything **fails closed** without `SANITY_TOKEN`, and legibly. The preview entry points answer 503 naming the missing pieces rather than throwing a Sanity client error, because a fresh clone hitting `/preview` should read as "not set up yet", not as a bug in the template.

**D — In-canvas section controls** (card 17). `src/lib/preview-edit-attr.ts` plus a preview-only wrapper in `SectionRenderer`: with `editDoc` absent the wrapper is a `<Fragment>` and renders nothing at all, which is why the static build stayed byte-identical and `npm run parity compare` passes 10/10 with the feature installed. The `pageBuilder` arrays gained a shared grouped, searchable insert menu (`SECTION_INSERT_MENU` in `sections.ts`), which is the menu that opens **in the canvas** when an editor inserts a section. The seeded in-Studio guide gained a Preview map row, two how-tos and a tip covering all of it.

---

_2026-05-30 — Forked from the Reid Design build; genericized to the ncs-astro-sanity-starter (core foundation + opt-in module library + bootstrap docs). Future projects start their own history from this entry._

---

_2026-06-12 — Audit-driven hardening + UI component stack + CI (U1-U10)._

- **Structured data genericization.** Replaced client-specific nouns in JSON-LD, OG, and page copy with generic tokens. `businessType` field on `siteSettings` drives the schema.org `@type` value.
- **Robots + RSS endpoints.** `src/pages/robots.txt.ts` generates allow-all + correct sitemap reference at build time; `src/pages/journal/rss.xml.ts` wires `@astrojs/rss` for the journal feed.
- **Accessibility fixes.** Skip-link, aria labels, color contrast, heading hierarchy, and keyboard-nav passes across all section components.
- **Module query fixes.** Co-located query files for all 13 modules audited and corrected; module routes verified against `siteSettings.sectionVisibility` toggles.
- **apply-brand hardening.** `--check` flag (dry-run diff mode), `brand.config.schema.json` validation, `--radius` knob for border-radius token, `workerName`/`domain` field coverage, print footer rewrite. `docs/brand/` is current.
- **CI + lint + 79 tests.** `.github/workflows/ci.yml` mirrors the local gate (`npm run check`): typegen, site build, Studio build, all tests. `npm run check` is the canonical one-command pre-commit gate. New scripts: `lint`, `lint:fix`, `format`. Test suite expanded to 79 tests across 6 files in `src/lib/` (adds `scriptAccent`, `slugify`, `sectionVisibility`, `utils`).
- **UI component stack.** `src/components/starwind/` (Astro-native accordion, dialog, dropdown, tabs primitives). `src/components/primereact/` (PrimeReact escape hatch with `PrimeIsland.tsx` wrapper). Magic UI token audit applied. `docs/agent/component-sources.md` added (shadcn, Radix, Vega, Starwind, Magic UI, PrimeReact sourcing guide + token-remap cheat sheet).
- **Four new page-builder blocks.** `faqSection` (inline FAQ accordion, SELF_CONTAINED, references `faqItem` docs), `logoStripSection` (client/partner logo row or grid, SELF_CONTAINED), `embedSection` (sandboxed iframe/URL embed for Calendly/Tally/etc., SELF_CONTAINED), `teamSection` (inline team member grid, SELF_CONTAINED). Block library grows from 17 to 21 total (11 general + 10 rich).
- **Schema flexibility.** `businessInfo` gains `businessModel` (`'in-person'`/`'remote'`) and `additionalLocations`. `siteSettings` gains `socialLinks` structured array (supersedes legacy flat social fields). `faqCategory` document type added; `faqItem` gains `categoryRef` reference field.
- **Three new modules + virtual-services rename.** `events`, `donations`, `team` modules added (routes: `/events`, `/donate`, `/team`). `e-design` module renamed to `virtual-services` (route: `/virtual-services`). Total modules: 13.

---

_2026-06-12 — Page-builder-first upgrade (A through D)._

**A -- Page-builder core.** `studio/schemaTypes/sections.ts` defines 9 general block types (heroSection, richTextSection, imageTextSection, gallerySection, quoteSection, statSection, ctaBandSection, videoSection, spacerSection), a `SECTION_TYPES` constant as the single source of truth, and `additionalSectionsField` as an append zone any page can import. `src/components/SectionRenderer.astro` maps each block `_type` to a component and owns the alternating-surface cadence (logic extracted to `src/lib/sectionCadence.ts`, unit-tested; blocks carry no color field). A custom `page` document type gives editors free-form pages served by `src/pages/[slug].astro`. Reserved-slug guard lives inside `getStaticPaths` (Astro isolated-scope requirement); shared list at `src/lib/reservedSlugs.ts`, unit-tested. `businessInfo` singleton split out of `siteSettings` (service areas, travel, availability, geo); `getSiteSettings()` merges them back under flat names. GROQ `sectionsProjection()`, `getPage`, `getAllPageSlugs`, and `getNavPages` added to `src/lib/queries.ts`.

**B -- Section-driven core pages.** `studio/schemaTypes/richSections.ts` defines 8 rich section types (founderSection, servicesGridSection, testimonialsSection, storySection, valuesSection, processSection, serviceAreaSection, guaranteeSection) and per-page curated lists. The home, about, services, and process pages now hold a `pageBuilder` array (their old structured fields are hidden + readOnly for rollback); all four routes render via `<SectionRenderer>`. `src/data/defaultSections.ts` holds code-defined default section arrays so a fresh clone with no Sanity project still renders non-blank. The process page graduated from a module into core. `scripts/seed-core.mjs` seeds the `pageBuilder` arrays.

**C -- Modules (lean).** The 9 feature modules (portfolio, shop, e-design, gift-certificates, press, resources, lead-magnets, style-quiz, budget-calculator) ship built and OFF under `modules/`. Enabling is now copy-a-folder: each module's query functions live at `modules/<name>/src/lib/<name>Queries.ts`, so there is no hand-pasting into core `queries.ts`. `siteSettings.sectionVisibility` toggles each. Offering pages (e-design, gift, press, resources) stay fixed-order by choice.

**D -- Brand reskin system.** `brand/brand.config.json` is the single source of truth (identity + palette + fonts + logo paths). `npm run apply-brand` (`scripts/apply-brand.mjs`) deterministically and idempotently rewrites `globals.css` tokens, `src/data/site.ts`, `studio/sanity.config.ts`, OG inputs, and font imports, then regenerates the OG image. The `/reskin` Claude skill (`.claude/skills/reskin/SKILL.md`) orchestrates the full rebrand: interview, font package install, apply-brand, WCAG AA contrast check, visual check via defaultSections, copy retone, and human checklist.

**Verification baseline after this upgrade:** `npm run build`, `npm run typegen`, `npm test` (22 node --test unit tests for sectionCadence + reservedSlugs), `npm --prefix studio run build`. Live Playwright screenshots and actual seed runs require a connected Sanity project.*

---

_2026-08-27: This starter becomes the library of record for the site family._

Six canonical files were installed at their natural paths, each carrying a first-line
`PORTABLE:` marker naming this repo as the library of record: `scripts/with-workerd.mjs`
(Windows workerd wrapper, a no-op until the Astro 7 / adapter 14 upgrade),
`scripts/free-dist.mjs` (releases a stale dev server's handle on `dist/`, genericized so
a copy needs no edit in any repo), `scripts/page-parity.mjs` (rendered-HTML parity
harness, parameterized to auto-detect `dist/client` versus `dist` and to auto-discover
its routes), `scripts/lib/sanity-lib.mjs` (seed/patch plumbing: dry-run-by-default apply
gate, Portable Text builders, idempotent asset uploader, reconciled onto the existing
`scripts/lib/loadEnv.mjs` rather than carrying a second env parser), `src/lib/contrast.ts`
(WCAG contrast math), and the new `scripts/sync-check.mjs` (the drift check itself).

`src/lib/theme-tokens.test.ts` applies contrast.ts to this repo's own `@theme` palette,
so a reskin that pushes body text under 4.5:1 fails `npm test` instead of shipping.
`.github/workflows/ci.yml` gained the stale-types guard: CI regenerates the Sanity types
and fails if the committed `src/lib/sanity.types.ts` differs. New npm scripts: `parity`,
`sync-check`, `free-dist`. Parity baselines for the nine built routes are committed in
`scripts/.parity/`, proven by a build, capture, rebuild, compare cycle at 9/9 PASS.

`PORTS.md` was created with fifteen port cards and the applied-to matrix. See the
[Library of record](../claude/library-of-record.md) doc (split out of CLAUDE.md) for the working rules, above
all the docs-in-sync clause: an improvement that generalizes gets a card in the same
commit that generalizes it.
