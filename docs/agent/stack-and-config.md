# Stack and Astro config

> Full stack/version notes and the astro.config.mjs levers that look tempting but break things.

## Stack

Pinned versions reflect what's known to work together as of May 2026. Bump deliberately, not casually.

- Astro 6.3.x with TypeScript in strict mode and `output: 'static'`. Requires Node 22.23.4 (pinned in `.nvmrc`, which every workflow reads; starter card 209).
- **Sanity v5** as the headless CMS. Schemas in `src/sanity/schemaTypes/`, written with `defineType`/`defineField`/`defineArrayMember` from `'sanity'`. Sanity TypeGen generates TypeScript types from the schemas (`npm run typegen`). All editable content lives in Sanity (services, testimonials, FAQs, projects, page singletons). Studio deployed alongside the site at `studio.<yourdomain>` or hosted on Sanity's free hosting.
- **Env-driven Sanity config:** the Sanity project ID and dataset are read from `PUBLIC_SANITY_PROJECT_ID` and `PUBLIC_SANITY_DATASET` at build time. `src/lib/sanity.ts` exposes a `sanityFetch(query, params, fallback)` wrapper that returns the fallback value when no project is configured (either env var absent or empty), so `npm run build` succeeds with no Sanity project set up. Pages render their empty-state fallback content rather than erroring. This is intentional: you can build and verify the site skeleton before wiring up Sanity.
- Tailwind 4 via `@tailwindcss/vite`. Brand tokens declared in `@theme` blocks inside `src/styles/globals.css`. There is no `tailwind.config.mjs` file.
- React 19 islands for anything interactive (mobile nav drawer, contact form, lightbox, theme toggle, back-to-top). Astro components for everything static.
- shadcn/ui primitives in `src/components/ui/` (Nova preset, Radix base). Extend Button with project-specific marketing variants only when the standard variants don't carry the brand.
- Motion (formerly Framer Motion), Astro View Transitions.
- sharp for image processing. Sanity handles its own image transformation pipeline for content images; sharp is for any locally-bundled assets (logo, OG image generator).
- opentype.js (dev-only) for the OG image generator at `scripts/generate-og-default.mjs`.
- `@astrojs/rss` wired at `/journal/rss.xml` via `src/pages/journal/rss.xml.ts`.
- `@astrojs/sitemap` for `sitemap-index.xml` (production sitemap).
- Three-state dark/light/system theme system: `ThemeToggle.tsx` React island plus an anti-FOUC bootstrap script in BaseLayout, persisted to `localStorage["theme"]`. The site is light-primary; dark mode is supported for visitor preference but not the primary read of the brand.
- `src/data/site.ts` as the single source of truth for hardcoded site identity (brand name, domain, asset paths, social URL strings the build needs at compile time). Editor-controlled content goes through Sanity.
- **Web3Forms** for the contact form (NCS standard pattern). Free tier covers 250 submissions/month.
- Cloudflare Web Analytics for privacy-friendly traffic (no cookie banner needed).
- **Cloudflare Workers** for hosting (not Pages). The two products merged in early 2026; Pages is in maintenance mode, Workers gets all new investment. Use `wrangler deploy`. Astro adapter config is `cloudflare({ imageService: 'compile' })` so image processing stays at build-time via Sharp -- never reaches the Cloudflare Images runtime binding (avoids surprise per-transform fees, no Workers binding required).
- **Current set since 2026-12-18 (starter PORTS.md card 240); it overrides any older number in this file:** `sanity` and `@sanity/vision` 7.1.0, `@sanity/astro` 4.1.2, `@sanity/client` 8.18.0, `@sanity/ui` 4.4.16, `@sanity/icons` 5.4.1, `@sanity/visual-editing` 6.2.1, `styled-components` 6.7.0, `astro` ^7.5.2, `@astrojs/cloudflare` 14.4.11, `wrangler` ~4.176.0, `typescript` 6. Sanity 7 nests its own `@sanity/ui` 5 alpha under `@sanity/sdk-react`: leave it, and count only the top-level copy. Do not take adapter 15 (new config format) or TypeScript 7 (Astro's checker refuses it).
- **`@astrojs/cloudflare` is pinned to exactly `13.5.5`.** Version 13.6.0 introduced a regression: the image optimizer writes optimized assets to `dist/client/_astro/` but then reads them back from `dist/_astro/`, a mismatch that causes the build to fail or produce broken image URLs. Do not upgrade this package without verifying the image pipeline still works end-to-end. Pinned in `package.json` with an exact version (no `^`).
- GitHub for version control.

### Astro config don'ts

A few `astro.config.mjs` levers that look tempting but break things -- left documented here so a future agent doesn't waste a cycle rediscovering them:

- **`security.csp` is disabled on purpose.** Astro 6 has a hash-based CSP feature that auto-generates SHA-256 hashes for inline scripts + styles. Enabling it satisfies Lighthouse's `csp-xss` audit on paper, but in practice the build-time hash pass misses at least one runtime-generated inline script (ClientRouter's view-transitions runtime emits one) and one inline style from the astro-island markup. The browser then blocks them -- theme bootstrap breaks, polish observer breaks. Re-enabling would need either nonce-based SSR (doesn't apply to our `output: 'static'`) or an audit of every inline script Astro and React might emit at runtime. Not worth chasing for an unscored audit. The `public/_headers` file still ships a `frame-ancestors` CSP, which is the only security-relevant directive for this setup (lets Sanity Studio iframe the live site for the preview pane).

- **`crossorigin="anonymous"` on Sanity CDN images breaks them.** Sanity's CDN doesn't send `Access-Control-Allow-Origin` for credential-less image requests, so the browser refuses the response and the image fails to render. Lighthouse's third-party-cookie warning about `sanitySession` is a real cookie, but the only known fix would proxy every image through a Cloudflare Worker -- not worth the engineering for an unscored Best Practices flag.

- **Do not remove `fixSanityDedupeAlias()` from `vite.plugins`, and do not set `SANITY_ASTRO_DISABLE_MODULE_DEDUPE=1`.** `@sanity/astro`'s dev-only `sanity:module-dedupe` plugin builds its alias with `.replace(/\/package\.json$/, '')`, which matches a forward slash only. On Windows the alias therefore points `sanity` at `node_modules/sanity/package.json` and `astro dev` dies with `[MISSING_EXPORT] ... is not exported by "node_modules/sanity/package.json"`. `astro build` never loads the plugin, so CI and production are unaffected. The helper (`src/lib/sanity-dedupe-alias.ts`, PORTABLE, spec `sanity-dedupe-alias.test.ts`) corrects the alias in place and is a no-op elsewhere. The off-switch env var drops the plugin's `optimizeDeps.include` list too, and the Studio then fails to hydrate in the browser. Story and measurements: starter PORTS.md card 60.

### Build order: typegen before build

`npm run build` runs `astro build` only. It does NOT chain typegen.

After any schema change, run `npm run typegen` first, then `npm run build`. The TypeScript types generated from Sanity schemas are consumed by page-level GROQ queries; a stale type file causes `astro check` and `tsc` to surface type errors that disappear once types are regenerated. Use `npm run build:full` (`npm run typegen && astro build`) to run both in one step.

### Sitemap `/404` filter

`astro.config.mjs` passes a `filter` function to `@astrojs/sitemap` that excludes `/404` from the generated sitemap. Without the filter, Astro includes the 404 page in `sitemap-index.xml`, which tells crawlers to index a page that should never appear in search results. The filter is one line and should stay.

## Stack essentials, the longer notes (moved from CLAUDE.md)

- **Contact form** on Cloudflare Email Sending + D1 (`CONTACT_DB`, mail to the race inbox; `src/pages/api/contact.ts`), **Cloudflare Web Analytics** (cookieless, no banner), and **GA4** when `PUBLIC_GA_ID` is set (production hostname only; `registration_click` and `generate_lead`, plus the shared link events of card 217; `docs/agent/analytics.md`).
- **The Studio kit** (starter cards 106 to 120): the Studio opens on Home (race checklist, Is it live?, Race results with "Fetch the latest results" (card 202, `src/lib/results-import.ts`), Fix-it list, Visitors, Your pages), with Quick update, Messages, Site Guide and Checkup in the top bar, the race's own paper, rust and forest chrome, plate icons and a `/studio/` boot page. The kit's design language (card 128) takes the race's devices from `brand/brand.config.json` `studio.look`; Home's banner type, eyebrow, stamp and plate button are data in `kit.config.ts` `homeBanner.style` (card 135); `src/sanity/studioArt.css` is left with only the Site Guide banner's title and eyebrow. Site settings: `src/sanity/kit.config.ts`, `src/sanity/raceCheckup.ts`, `src/sanity/structure.ts`; the PORTABLE kit is `src/sanity/kit/` and `src/sanity/workflow/`. Detail and the settings each piece needs: `docs/agent/studio-kit.md` and OPERATIONS.md "The Studio kit".
- **The authoring kit** (starter card 109): page templates for the race year (`src/sanity/pageTemplates.ts`, grouped as "Group: Title" in the new-page menu), fifteen race-year saved sections (`src/sanity/sectionPatterns.ts`, `npm run seed:patterns`), synced sections, the picture picker (`npm run thumbnails` after a build, from `/styleguide/sections/`) and page warnings (`pageRules` in `kit.config.ts`). A new block needs a fixture on that wall and a thumbnail, or the `authoring` unit test fails. The builder kit (starter card 173, `src/sanity/schemaTypes/builderSections.ts`, `src/components/builder-blocks/`) adds eight smaller blocks: columns, a button row, tabs, a timeline, a letter, event details (calendar file, directions, Event JSON-LD), a schedule and photo cards. Detail: `docs/agent/sanity.md`.
- **Starter cards 186 to 198** (the Auburn port run, 2026-10-27): the one scale and `shapes.css` in the race's plate values, the photo hero Style, Latest video and Downloads (documents capability), six more builder blocks, Map and directions from the race document's address (`src/lib/business-data.ts`), the phone action bar, the client notes layer (off). What was left out and why: `docs/agent/changelog.md`. Run `sync-check` with `NCS_STARTER_DIR` set: `package.json` still names the starter.
- **Layout slots** (starter card 72): `brand/brand.config.json` `layout` (header, hero, density, cards, motion), resolved by `src/lib/site-layout.ts` (PORTABLE) into `src/data/layout.ts` by `apply-brand`, and spread on `<html>` by `layoutAttrs()`; a default emits nothing. Only `motion` acts here, set to `fade` (starter card 192, the flow layer; `docs/agent/animation.md`); the race draws its own header and `RaceHero`, and `hero: board` is not used. Detail in `.claude/rules/brand-reskin.md`.
