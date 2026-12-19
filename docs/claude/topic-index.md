# Topic index (moved from CLAUDE.md)

Companion tactical runbook: `OPERATIONS.md`. New-project setup entry point: `docs/bootstrap/NEW-PROJECT.md` (authored in a later phase -- that runbook is the intended start for any team adapting this starter for a new client). Cross-repo shared-improvement registry: `PORTS.md` (see [library-of-record.md](library-of-record.md)).

Read these on demand. They are NOT auto-loaded, and they are referenced as plain paths so they stay lazy. Open with the Read tool when a task touches the area.

**Note:** the `docs/agent/` deep-dives are being genericized in a later pass. Some may still contain client-specific examples until that pass completes. Trust the patterns; ignore client-specific nouns.

`docs/bootstrap/` and `docs/modules/` are forthcoming (authored in a later phase). `docs/bootstrap/NEW-PROJECT.md` will be the setup entry point for adapting this starter to a new project.

| Area                                                                                                     | Doc                                                                  |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| **Open loops registry (read early each session)**                                                        | `docs/PENDING.md`                                                    |
| Stack detail + astro.config landmines                                                                    | `docs/agent/stack-and-config.md`                                     |
| Page + section architecture, nav, visibility toggles                                                     | `docs/agent/page-architecture.md`                                    |
| Brand colors + theme system (light/dark discipline)                                                      | `docs/agent/theme-and-color.md`                                      |
| Brand reskin system (config schema, apply-brand, /reskin skill)                                          | `docs/brand/brand-system.md`                                         |
| Polish layer (brand stripe, card-lift, scroll, script accents)                                           | `docs/agent/polish-layer.md`                                         |
| Animation layer (motion, scroll-reveal, script accent)                                                   | `docs/agent/animation.md`                                            |
| Typography + spacing tokens                                                                              | `docs/agent/design-tokens.md`                                        |
| Component catalog + long-read layout                                                                     | `docs/agent/components.md`                                           |
| Component sourcing (shadcn, Starwind, Magic UI, PrimeReact, copy-paste sources, token-remap cheat sheet) | `docs/agent/component-sources.md`                                    |
| Error + empty states                                                                                     | `docs/agent/error-states.md`                                         |
| Image handling                                                                                           | `docs/agent/images.md`                                               |
| Accessibility                                                                                            | `docs/agent/accessibility.md`                                        |
| SEO + JSON-LD                                                                                            | `docs/agent/seo.md`                                                  |
| Performance budgets + Lighthouse                                                                         | `docs/agent/performance.md`                                          |
| Analytics: GA4 hostname guard + goal events                                                              | `docs/agent/analytics.md`                                            |
| Content data + Sanity integration                                                                        | `docs/agent/sanity.md`                                               |
| The Studio plan: who edits, their jobs by season, the surface for each                                   | `docs/agent/studio-plan.md`                                          |
| The Studio design: menu, Home, tables, editor, colors and what was built differently                     | `docs/agent/studio-design.md`                                        |
| Course map: what each source (Parks map, OSM, Google, the old race map) can give it                      | `docs/agent/course-map-sources.md`                                   |
| Deployment + env vars + rebuild model                                                                    | `docs/agent/deployment.md`                                           |
| Editor-driven vs hardcoded                                                                               | `docs/agent/editor-vs-hardcoded.md`                                  |
| Cross-repo shared improvements (port cards + applied-to matrix + drift check)                            | `PORTS.md`                                                           |
| Change history (prose ledger; the checkable matrix lives in PORTS.md)                                    | `docs/agent/changelog.md`                                            |
| New-project setup runbook + pre-launch checklist (forthcoming)                                           | `docs/bootstrap/NEW-PROJECT.md`, `docs/bootstrap/setup-checklist.md` |
| Per-module enable guides (forthcoming)                                                                   | `docs/modules/<module-name>.md`                                      |

## Docs map (moved from CLAUDE.md)

| Need                                                                                        | Read                                                                                     |
| ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Open loops (read early each session)                                                        | `docs/PENDING.md`                                                                        |
| Tactical playbook (deploy, patch content, audits)                                           | `OPERATIONS.md`                                                                          |
| npm script detail, parity, tests, CI gates                                                  | `docs/claude/commands.md`                                                                |
| Routes table and opt-in modules                                                             | `docs/claude/routes-and-modules.md`                                                      |
| Files safe to edit by hand                                                                  | `docs/claude/safe-to-edit.md`                                                            |
| PORTS.md and sync-check working rules                                                       | `docs/claude/library-of-record.md`                                                       |
| Shared code conventions and Claude habits (PORTABLE, imported above)                        | `docs/claude/family-conventions.md`                                                      |
| Deep dives (theme, components, SEO, performance, Sanity, deployment...)                     | `docs/claude/topic-index.md` then `docs/agent/*`                                         |
| Cross-repo registry                                                                         | `PORTS.md`                                                                               |
| New-project setup                                                                           | `docs/bootstrap/NEW-PROJECT.md`                                                          |
| Change history                                                                              | `docs/agent/changelog.md`                                                                |
| The Site Guide: how to write a guide, the blocks, the wording test                          | `docs/agent/studio-guides.md`                                                            |
| GA4 events; the Report tool (card 218, `src/config/board.ts`, switch `PUBLIC_BOARD_REPORT`) | `docs/agent/analytics.md`, `docs/agent/studio-kit.md` ("The Report", the starter's text) |

Path-scoped rules (load automatically in `.claude/rules/`): `live-preview.md`, `dependencies-and-deploy.md`, `sanity-schema.md`, `brand-reskin.md`, `baked-assets-and-scripts.md`, `data-scripts.md`, `foundation-files.md`, `ui-verification.md`, `copy-and-voice.md`.
