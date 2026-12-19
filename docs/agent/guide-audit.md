# Guide audit, December 2026

A working list for the rewrite of the Site Guide. Delete this file when the rewrite ships.

Every guide in `src/sanity/guides/content.ts` and every tour in `src/sanity/studio-tours.ts` was read against the
Studio's code, and the main screens were opened on the test bench on 2026-12-19. "Out of date" means a step, a path or a
fact is wrong today. "Holds" means the steps still work, though the page still needs the new layout and today's names.

**15 of 31 guides are out of date. 4 of 5 tours need a change. All 9 pictures show the old Studio.**

## What the bench could not show

Race day, The Course, Menus and footer and Live preview never finished loading there, so what is said about them comes
from the code. Check these on a signed-in Studio, or on the bench with a longer wait, before writing about them: the
Race day form, section editing, Live preview, and the labels on a picture (`Replace`, `Alt text`).

## Guides that are out of date

| Guide                        | What is wrong                                                                                                                                                                                                                                               |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `start-here`                 | Says Home, Content and Live preview are along the very top; they are rows in the side menu. Its list of the left menu is the old one. Sends people to the `Publish` at the bottom right; that one still works, but the main button is now at the top right. |
| `structure-and-presentation` | The `Edit` switch is now `Edit mode`. The "small open-in-a-new-tab button" is now `Open on the website`. Says everyone has Media; the staff view does not.                                                                                                  |
| `change-the-race-date`       | Says 2026 was the 23rd running and 2027 is the 24th. The race record says 2026 was the 24th, so 2027 is the 25th.                                                                                                                                           |
| `entry-fees`                 | The menu row is `Distances and fees`, not "Distances".                                                                                                                                                                                                      |
| `fix-a-runners-name`         | Path starts at "Results and records"; `Runners` is its own row under Results. Also names a real runner as an example: drop the name.                                                                                                                        |
| `hours-and-address`          | "The race" is now `Race day`. The switch is `Confirmed by the race director`, not "confirmed".                                                                                                                                                              |
| `home-page`                  | "Visits" is now a row headed `Visits this week`, and it is empty until visitor numbers are connected. `Recent edits` and `All quick updates` are missing. The card order has changed.                                                                       |
| `quick-update`               | Sends people to Content for `Race notices`, which has its own menu row.                                                                                                                                                                                     |
| `undo-earlier`               | Undo is not at the top of the page. `Undo last change` is in the "..." menu at the foot. `History` at the top right is not mentioned.                                                                                                                       |
| `page-templates`             | "Press + on the pages list" is now `New page` above the table, or `New`, then `Page`. The path "Pages (course, records, contact)" is now just `Pages`. "Site setup" is `Menus and footer` in the menu.                                                      |
| `registration-opens`         | "Open Distances" is now `Distances and fees`.                                                                                                                                                                                                               |
| `ask-for-volunteers`         | Same old path to Pages, and the same "press +".                                                                                                                                                                                                             |
| `race-notices`               | Path goes through Content. The tabs (All, Showing, Waiting, Ended, Switched off) are not mentioned. `Enabled`, `Show from` and `Hide after` are still right.                                                                                                |
| `mark-a-trekker`             | Path goes through Content and "Results and records"; `Results` has its own row.                                                                                                                                                                             |
| `quiet-months`               | "Start a new race year" is `New race year` in the menu.                                                                                                                                                                                                     |

## Guides that hold

| Guide                         | What to do with it                                                                                                            |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `the-not-confirmed-marker`    | Keep.                                                                                                                         |
| `race-day-schedule`           | Keep. The `+` at the top and dragging rows by the dots still work. `New line` on the Content screen does the same as `+`.     |
| `sponsors`                    | Keep. Same list as the schedule. `New`, then `Sponsor` is quicker from anywhere.                                              |
| `results-after-race-day`      | Keep. Split out "fetch the results now", a job of its own.                                                                    |
| `a-runner-asks-to-be-removed` | Keep.                                                                                                                         |
| `edit-a-page`                 | Split. Words stay here; adding, moving, copying and removing sections need a page of their own.                               |
| `change-a-photo`              | Keep once its labels are checked on a screen.                                                                                 |
| `yearly-checklist`            | Keep the slug, shorten. It repeats the `New race year` screen, which ticks itself.                                            |
| `website-status`              | Keep. The wording matches the code.                                                                                           |
| `help-panel`                  | Keep. The button is now only a question-mark icon, so show a picture of it.                                                   |
| `share-a-preview`             | Keep. "The menu next to Publish" is the "..." at the foot of the page; say so, as the Publish people see first is at the top. |
| `messages`                    | Keep.                                                                                                                         |
| `reuse-sections`              | Keep, with the same note about the "..." menu.                                                                                |
| `synced-sections`             | Keep.                                                                                                                         |
| `race-week`                   | Keep as three short parts: the week before, race morning, the days after.                                                     |
| `reading-your-report`         | Keep, under Upkeep. Administrators only.                                                                                      |

Nothing is dropped. Slugs stay, because the "How to" links beside fields and the guide links on Home use them. If a
heading changes, change the matching entry in the field links in the same commit.

## Tours

| Tour           | What to change                                                                                                                                                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `first-visit`  | Nothing. All six stops land. ("Short videos" came out with the clips.)                                                                                                                                                                     |
| `helper-start` | Checkup and Media are inside Upkeep, which starts closed, so those two stops light up nothing.                                                                                                                                             |
| `quick-update` | The five job tiles only show in season (three in race week, two after). Outside it those stops light up nothing. Cut the tour to the list itself and one line about the seasons.                                                           |
| `publish`      | Light the `Publish` at the top (`editor-publish`), not the one at the foot. The last stop promises "Earlier versions", which is switched off on this site: point it at `History` (`editor-history`) and the Trash instead.                 |
| `race-year`    | The last stop opens the Content screen, not the race-year checklist: its link is `race-year` and must be `this-years-race;race-year`. The first stop shows the older inner list; light the menu group or the New race year screen instead. |

The same short link is in `src/sanity/kit.config.ts` twice: "Start a new race year" under `quickActions` and in the
"Your pages" list. Both need the longer form. This is a fault in the links, not the words, and is not fixed yet.

## Pictures

All nine in `src/sanity/guides/shots.ts` were taken on 2026-10-19: `home-checklist`, `quick-update-tiles`,
`quick-update-form`, `race-date-field`, `race-links`, `distance-fees`, `sponsors-list`, `notices-list`, `trekker-tick`.
Retake them on the bench, or remove the ones a step does not need. New ones worth having: the side menu, the top of the
editor (status, `Publish`, `History`), the "..." at the foot, the question-mark button, and the Live preview toolbar.

## What has no guide today

- Finding anything with the search box (Ctrl K), and the bell
- Working in a list: tabs, search, choosing several rows, publishing or binning them together
- "Ready to publish": what it checks and what `Show me` does
- `History`: who changed what
- Taking something off the website, the Trash, and bringing it back
- Adding, moving, copying and removing sections
- The preview's page outline, and checking the phone view
- Downloads; Menus and footer; Course features; Redirects
- The `New race year` screen
- The Checkup
- Keeping the Studio on a phone, and light or dark
- "Something's wrong": a change is not showing, the update failed, a page is missing, a picture will not go in

## Proposed section tree

New pages are in _italics_. Everything else keeps its slug.

1. **Start here**
   - Start here: how this all works (`start-here`)
   - What Home shows you (`home-page`)
   - _Find anything: the menu, the search box and the bell_
   - Content and Live preview: two ways in (`structure-and-presentation`)
   - _Publish a change_
   - Is my change on the website yet? (`website-status`)
   - Help for this page (`help-panel`)
2. **Race week**
   - Race week, day by day (`race-week`)
   - Quick update, from your phone (`quick-update`)
   - Change or switch off a race notice (`race-notices`)
   - Read messages from the website (`messages`)
3. **This year's race**
   - Registration opens (`registration-opens`)
   - Change the race date (`change-the-race-date`)
   - Entry fees and caps (`entry-fees`)
   - The race-day schedule (`race-day-schedule`)
   - Sponsors (`sponsors`)
   - Ask for volunteers (`ask-for-volunteers`)
   - _Course features_
   - Where the race starts: the address (`hours-and-address`)
   - The "Not confirmed" marker (`the-not-confirmed-marker`)
4. **Results and runners**
   - What happens after race day (`results-after-race-day`)
   - _Fetch the latest results now_
   - Mark a trekker (`mark-a-trekker`)
   - Fix a runner's name (`fix-a-runners-name`)
   - A runner asks to be removed (`a-runner-asks-to-be-removed`)
5. **Pages and pictures**
   - Change the words on a page (`edit-a-page`)
   - _Add, move, copy or remove a section_
   - Change a photo (`change-a-photo`)
   - Start a page from a template (`page-templates`)
   - Reuse a section (`reuse-sections`)
   - Keep a section the same everywhere (`synced-sections`)
   - Show someone a page before it is live (`share-a-preview`)
   - _Put up a file to download_
   - _Change the menus and the footer_
6. **The race year**
   - The quiet months (`quiet-months`)
   - The once-a-year list (`yearly-checklist`), built around `New race year`
7. **Something's wrong?**
   - _My change is not on the website_
   - Undo a change (`undo-earlier`)
   - _Take something down, or bring it back from the Trash_
   - _A page address changed: redirects_
8. **Upkeep**
   - _The Checkup: what needs attention_
   - _Working in a list: tabs, search and several at once_
   - _The Studio on your phone, and light or dark_
   - Reading your report (`reading-your-report`)

That is 31 existing pages and 13 new ones. `History` goes in Undo a change, and "Ready to publish" in Publish a change,
so neither needs its own page. If 44 feels like too many, the first to fold in are redirects, course features and light
or dark.
