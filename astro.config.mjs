// @ts-check
import { execSync } from 'node:child_process';
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sanity from '@sanity/astro';

import { readFile, writeFile } from 'node:fs/promises';
import {
  buildRedirectMap,
  fileStyleRedirectLines,
  prependRedirectLines,
} from './src/lib/redirects.ts';
import { dropRedirectsOverLivePages } from './src/lib/redirect-guard.ts';
import { leaveOutSpacedRedirects } from './src/lib/redirect-spaces.ts';
import { launchRedirects } from './src/lib/launch-redirects.ts';
import { fixSanityDedupeAlias } from './src/lib/sanity-dedupe-alias.ts';
import { studioConfigModule } from './src/lib/studio-route.ts';

// The Sanity project id is PUBLIC by design: it ships in every client bundle.
// A fresh clone with no .env still builds; the Studio then shows a project-not-
// found screen until PUBLIC_SANITY_PROJECT_ID is set (see .env.example).
const SANITY_PROJECT_ID = process.env.PUBLIC_SANITY_PROJECT_ID || 'placeholder-project-id';
const SANITY_DATASET = process.env.PUBLIC_SANITY_DATASET || 'production';

// -----------------------------------------------------------------------------
// Build-time reads from Sanity (redirects + pages kept out of search)
// -----------------------------------------------------------------------------
// Both are FULLY fail-safe. Any problem - no project, no token, Sanity down, bad
// data - returns the empty answer and the build carries on exactly as it did
// before this feature existed. Neither read may ever fail a build.
//
// This runs in the Astro CONFIG, before any integration, so it cannot use
// src/lib/sanity.ts (that module reads import.meta.env, which is not populated
// yet). loadEnv is Vite's own .env reader and is already a dependency of Astro.
const configEnv = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), '');
const SANITY_API_VERSION =
  process.env.PUBLIC_SANITY_API_VERSION || configEnv.PUBLIC_SANITY_API_VERSION || '2026-05-01';
const SANITY_READ_TOKEN = process.env.SANITY_API_READ_TOKEN || configEnv.SANITY_API_READ_TOKEN;
const SANITY_CONFIGURED =
  SANITY_PROJECT_ID !== 'placeholder-project-id' && SANITY_PROJECT_ID !== 'your-project-id';

/** One GROQ query against the Sanity HTTP API. Returns `fallback` on anything
 *  that is not a clean 200. */
/**
 * @template T
 * @param {string} query GROQ.
 * @param {T} fallback Returned on any non-200 or when Sanity is unconfigured.
 * @returns {Promise<T>}
 */
async function cmsQuery(query, fallback) {
  if (!SANITY_CONFIGURED) return fallback;
  try {
    // CI reads a pinned content snapshot from a local server (PORTS.md card 138,
    // scripts/snapshot.mjs); unset everywhere else, so deploys read the live API.
    const snapshot = (process.env.SANITY_SNAPSHOT_URL ?? '').trim().replace(/[/]+$/, '');
    const url =
      (snapshot || `https://${SANITY_PROJECT_ID}.api.sanity.io`) +
      `/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers:
        SANITY_READ_TOKEN && !snapshot ? { Authorization: `Bearer ${SANITY_READ_TOKEN}` } : {},
    });
    if (!res.ok) return fallback;
    const { result } = await res.json();
    return result ?? fallback;
  } catch {
    return fallback;
  }
}

// Editor-managed redirects. Each published `redirect` document becomes one entry
// in Astro's `redirects` map, which the Cloudflare adapter emits as a real
// 301/302. Most of them are filed automatically when a page's web address
// changes (src/sanity/components/slugRedirect.tsx); the shaping rules live in
// src/lib/redirects.ts so the Studio and the build agree on what a path is.
//
// The live-page guard (src/lib/redirect-guard.ts, card 22 addendum 2026-09-29):
// a redirect whose OLD address is where a published page lives NOW is dropped,
// because Cloudflare applies _redirects before it serves files and it would
// shadow the page. A rename and a rename back produces exactly that loop. The
// address of each slugged type is listed below; a repo with more slugged routes
// adds a line (the same map pathForDoc() in src/sanity/urls.ts holds). Archived
// pages are not built, so a redirect away from one is left alone.
/** @type {Record<string, (slug: string) => string>} */
const LIVE_PATH_BY_TYPE = {
  page: (slug) => `/${slug}`,
  journalEntry: (slug) => `/journal/${slug}`,
};
const redirectRead = await cmsQuery(
  `{
    "redirects": *[_type == "redirect" && defined(from) && defined(to)]{from,to,permanent},
    "live": *[_type in $types && defined(slug.current) && archived != true &&
              !(_id in path("drafts.**"))]{_type, "slug": slug.current}
  }`.replace('$types', JSON.stringify(Object.keys(LIVE_PATH_BY_TYPE))),
  { redirects: [], live: [] },
);
// A space in an address breaks its _redirects line, and Cloudflare then refuses
// the whole upload: leave that one entry out and name it (src/lib/redirect-spaces.ts).
const { usable: usableRedirects, skipped: spacedRedirects } = leaveOutSpacedRedirects(
  Array.isArray(redirectRead?.redirects) ? redirectRead.redirects : [],
);
if (spacedRedirects.length) {
  console.warn(
    `[redirects] skipped ${spacedRedirects.length} redirect(s) with a space in the address: ${spacedRedirects.join(', ')}`,
  );
}
const guarded = dropRedirectsOverLivePages(
  buildRedirectMap(usableRedirects),
  (Array.isArray(redirectRead?.live) ? redirectRead.live : []).map(
    (/** @type {{ _type: string; slug: string }} */ doc) =>
      LIVE_PATH_BY_TYPE[doc._type]?.(doc.slug) ?? null,
  ),
);
if (guarded.dropped.length) {
  console.warn(
    `[redirects] skipped ${guarded.dropped.length} redirect(s) from an address a published page lives at now: ${guarded.dropped.join(', ')}`,
  );
}
const cmsRedirects = guarded.redirects;

// Pages the editor keeps out of search. "Keep this page out of Google"
// (page.hideFromSearch) has to do two things: put a robots tag on the page
// (src/pages/[slug].astro does that) and drop the page from the sitemap, which
// is built here. Archived pages are listed too, belt and braces - they are never
// built, so no URL of theirs can reach the sitemap anyway.
const hiddenPagePaths = new Set(
  (
    await cmsQuery(
      '*[_type == "page" && defined(slug.current) && (hideFromSearch == true || archived == true)].slug.current',
      [],
    )
  )
    .filter((/** @type {unknown} */ slug) => typeof slug === 'string' && slug)
    .map((/** @type {string} */ slug) => `/${slug}`),
);

// The commit this build came from, for /build-info.json (Studio kit, PORTS.md
// card 106). Read HERE, in Node, because the route prerenders inside workerd,
// where process.env.GITHUB_SHA is not visible. GitHub Actions sets GITHUB_SHA;
// a local build asks git; no git (a tarball) gives null. Handed to the route
// as a Vite define below.
const BUILD_COMMIT = (() => {
  const sha = process.env.GITHUB_SHA || process.env.WORKERS_CI_COMMIT_SHA;
  if (sha) return sha.slice(0, 7);
  try {
    return execSync('git rev-parse --short=7 HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
  } catch {
    return null;
  }
})();

// https://astro.build/config
// FILE-STYLE REDIRECT SOURCES (PORTS.md card 160). trailingSlash 'always' makes
// Astro write "/index.htm" into _redirects as "/index.htm/", and the host only
// adds a trailing slash to extensionless paths, so the old address 404s. After
// the build (the adapter appends its rules to _redirects in the same hook) this
// puts an exact, slashless line for every such source at the top of the file.
// Covers launch redirects and editor redirects alike, since it reads the final
// map. The arithmetic and its tests are in src/lib/redirects.ts.
/** @returns {import('astro').AstroIntegration} */
function fileStyleRedirects() {
  /** @type {import('astro').AstroConfig | undefined} */
  let resolved;
  return {
    name: 'file-style-redirects',
    hooks: {
      'astro:config:done': ({ config }) => {
        resolved = config;
      },
      'astro:build:done': async ({ logger }) => {
        if (!resolved) return;
        const lines = fileStyleRedirectLines(resolved.redirects ?? {});
        if (lines.length === 0) return;
        const file = new URL('./_redirects', resolved.build.client);
        const existing = await readFile(file, 'utf8').catch(() => '');
        await writeFile(file, prependRedirectLines(existing, lines));
        logger.info(`added ${lines.length} slashless rule(s) for file-style sources`);
      },
    },
  };
}

export default defineConfig({
  site: 'https://stonesteps50k.com',
  output: 'static',
  // Canonicals and the sitemap use the slash form; every internal link matches (src/lib/links.ts withSlash).
  trailingSlash: 'always',
  // 2026-08-28: no sessions anywhere in this template (there is no gated area
  // or login), so opt out. Left on, @astrojs/cloudflare v14 auto-declares a
  // "SESSION" KV binding in the generated dist/server/wrangler.json, and a KV
  // binding with no namespace id fails the deploy. A fork that adds a login
  // turns this back on and creates the namespace deliberately.
  session: false,
  // THE TWO RENDER-BLOCKING STYLESHEETS WERE THE WHOLE REMAINING GAP, and
  // inlining them is worth 11 Lighthouse points (docs/PENDING.md entry 10).
  // Measured on a local harness that GZIPS, because an uncompressed one makes
  // the 242KB raw stylesheet the gate in every variant and that is the trap
  // entry 10 warns about. Mobile preset, median of three, gzip plus 50ms per
  // response: performance 88 -> 99, FCP 2.00s -> 1.56s, LCP 2.47s -> 1.56s,
  // TBT 332ms -> 55ms. In a real throttled browser (4x CPU, 1.6Mbps, 150ms
  // RTT) FCP goes 856ms -> 640ms and LCP 944ms -> 844ms, so this is a reader's
  // win and not only the model's.
  //
  // IT COSTS BYTES, AND THE TRADE IS DELIBERATE. The home page's HTML goes
  // from 35KB to 94KB gzipped and the CSS is no longer cached across pages, so
  // a three-page visit downloads about 275KB instead of about 155KB. The site
  // is six templates a visitor reads once, on a phone, and the first paint is
  // the thing worth buying; a documentation site with deep browsing sessions
  // should make the opposite call.
  //
  // ONE REGRESSION CAME WITH IT, and it is recorded rather than hidden: the
  // home page's CLS goes from 0.000004 to 0.053 (hard gate 0.1) because the
  // page now paints BEFORE the display webfont can land, so the wordmark
  // reflows per glyph. It measures ZERO on any throttled connection, where the
  // remaining 90KB of HTML takes longer than the 16KB font. See the metric
  // overrides in globals.css for the half of it that was a real bug.
  build: { inlineStylesheets: 'always' },
  // `imageService: 'compile'` tells @astrojs/cloudflare to process images
  // with Sharp at build time and ship plain static files — no Cloudflare
  // Images runtime, no per-transform fees, no Workers binding required.
  // The adapter's default would otherwise wire up the IMAGES binding which
  // is meant for SSR sites that want on-demand transforms (we don't).
  adapter: cloudflare({ imageService: 'compile' }),
  // Old address -> new address forwards, managed by the editor in the Studio and
  // read at build time above. The Cloudflare adapter turns these into real
  // 301/302s. A repo that also needs hand-written launch redirects puts them
  // BEFORE the spread, so an editor entry can correct one without a code change.
  redirects: {
    // LAUNCH REDIRECTS (src/lib/launch-redirects.ts), declared BEFORE the CMS spread
    // so an editor can still override one from the Studio without a code change.
    //
    // /all-time-records is the single highest-risk item in this migration. It
    // is one of only three real URLs on the WordPress site it replaces, and it
    // has twenty years of inbound links from running forums pointing at it.
    // Losing it loses the audience that already knows this race exists. Two more
    // old addresses (/the-course, /dev/wordpress/course) were added on 2026-10-05
    // after GA4 showed visitors landing on the 404 page.
    //
    // They live in code rather than only in Sanity because a code redirect survives
    // an empty dataset: a restore, a bad deploy or a dataset swap must not
    // silently drop them. normalizeRedirectPath strips the trailing slash, so
    // each entry covers both the bare and the trailing-slash form.
    ...launchRedirects,
    ...cmsRedirects,
  },
  integrations: [
    mdx(),
    // Embedded Sanity Studio at /studio (added 2026-08-28). This is the ONE
    // studio: it rebuilds with every deploy, so it can never drift stale the
    // way a hosted *.sanity.studio deploy does. The config it loads is the
    // repo-root sanity.config.ts.
    //
    // NO studioBasePath (PORTS.md card 120): the site owns the /studio page
    // (src/pages/studio/index.astro: its title, icons and a branded splash).
    // Setting studioBasePath would also inject Sanity's own page at /studio.
    // studioConfigModule() in vite.plugins below serves the Studio its config
    // instead, exactly as the integration did (hash history, basePath "/").
    sanity({
      projectId: SANITY_PROJECT_ID,
      dataset: SANITY_DATASET,
      useCdn: false,
    }),
    sitemap({
      // /studio and /preview are Studio plumbing (SSR, noindex). The sitemap
      // only walks prerendered routes so they are mostly excluded already, but
      // the filter makes it explicit and future-proof.
      //
      // A custom page whose editor ticked "Keep this page out of Google" (or
      // that is archived) drops out here too. `page` is a full URL, so compare
      // on the pathname with the trailing slash Astro's directory format adds.
      filter: (page) => {
        if (page.includes('/404') || page.includes('/studio') || page.includes('/preview'))
          return false;
        // The styleguide is the fixed-data wall the visual-regression suite
        // shoots. It is a real built route so Playwright can load it, and it is
        // not a page anybody should arrive at from a search.
        if (page.includes('/styleguide')) return false;
        // Runner pages are deliberately noindex: 711 pages each titled with a
        // private individual's name and home city is a real escalation in
        // findability over a results table, and the race gains nothing from
        // indexing them. They stay reachable from the results themselves and
        // from the search on /records. See src/pages/runners/[slug].astro.
        if (page.includes('/runners/')) return false;
        try {
          const path = new URL(page).pathname.replace(/\/+$/, '');
          return !hiddenPagePaths.has(path);
        } catch {
          return true;
        }
      },
    }),
    react(),
    fileStyleRedirects(),
  ],
  vite: {
    // fixSanityDedupeAlias() repairs @sanity/astro's dev-only alias, which is
    // broken on Windows (it points `sanity` at a package.json FILE, so `astro
    // dev` dies with MISSING_EXPORT). It does nothing in `astro build` and on
    // macOS/Linux. Do not delete it, and do not "fix" this with
    // SANITY_ASTRO_DISABLE_MODULE_DEDUPE=1 (the Studio then fails to hydrate).
    // Full story: src/lib/sanity-dedupe-alias.ts and PORTS.md card 60.
    // The build's commit for /build-info.json (see BUILD_COMMIT above).
    define: { __NCS_BUILD_COMMIT__: JSON.stringify(BUILD_COMMIT) },
    // studioConfigModule(): the `sanity:studio` module for /studio (see above).
    plugins: [tailwindcss(), fixSanityDedupeAlias(), studioConfigModule()],
    optimizeDeps: {
      // `sanity` USED TO BE EXCLUDED HERE; IT IS NOT ANY MORE (2026-09-29).
      // The exclude was a workaround for a misdiagnosed crash: on Windows
      // `astro dev` died with `[MISSING_EXPORT] ... is not exported by
      // "node_modules/sanity/package.json"`, which looked like a rolldown
      // self-reference bug in sanity's own imports. It was really
      // @sanity/astro's dev-only `sanity:module-dedupe` alias pointing `sanity`
      // at its package.json FILE (a forward-slash-only regex). Now that
      // fixSanityDedupeAlias() (vite.plugins above) repairs the alias, `sanity`
      // pre-bundles normally, and the embedded Studio hydrates under
      // `npm run dev` (it did not while `sanity` was excluded: the browser
      // logged "does not provide an export named 'c'" for
      // react/compiler-runtime, because that CJS entry never got its ESM
      // pre-bundle). Do not add `sanity` back to this list.
      // Story: starter PORTS.md card 60.
      //
      // `astro build` does not run the optimizer, which is why none of this
      // was ever visible in CI or on the deployed site.
      //
      // @sanity/ui and styled-components predate this and are here for the
      // same class of reason: their ESM builds get mis-scanned by the
      // pre-bundler and both are bundled correctly by `astro build` anyway.
      //
      // Deliberately NO custom chunking here. An `advancedChunks` group forcing
      // styled-components + @sanity/ui into one chunk was tried in presacademy
      // on 2026-08-26 (chasing a theming crash) and made things worse: merging
      // those modules changes evaluation order and broke @sanity/ui's theme
      // init, surfacing as "TypeError: Cannot read properties of undefined
      // (reading 'v2')" from inside styled-components' generateAndInjectStyles.
      // Leave the bundler's default chunking alone.
      //
      // `react/compiler-runtime` has to be INCLUDED because of that exclusion
      // (Sanity phase 2, PORTS.md card 103). @sanity/ui 4 is compiled with the
      // React Compiler and imports React's own CommonJS `react/compiler-runtime`.
      // An excluded package's imports are served raw, so without this the dev
      // Studio fails to hydrate with "react/compiler-runtime.js does not provide
      // an export named 'c'". @sanity/astro only includes the older
      // `react-compiler-runtime` package. Dev only; `astro build` is unaffected.
      // (An earlier attempt on the phase-1 set, reverted because the SSR
      // environment ran two React instances, predates fixSanityDedupeAlias and
      // the phase-2 set; re-check "Invalid hook call" in the dev console.)
      exclude: ['@sanity/ui', 'styled-components'],
      include: ['react/compiler-runtime'],
    },
    // THE DEV SERVER HAS THREE ENVIRONMENTS AND THEY ALL NEED WORK HERE:
    // `astro` (the workerd module runner), `ssr` and `client`. Measured with a
    // configEnvironment probe rather than assumed, because the one that
    // RENDERS is `ssr`, and a fix aimed at the wrong one changes nothing while
    // looking correct.
    //
    // The `astro` block below: under the
    // Cloudflare adapter (it runs in workerd through the module runner),
    // @astrojs/react only pre-bundles react + react-dom together for
    // environments named `ssr`. Left alone, react-dom/server loads raw from
    // node_modules and resolves `react` itself while the islands get `react`
    // through Vite's transform: two evaluations of the same file, and every
    // island render logs "Invalid hook call ... reading 'useRef'" from
    // react-dom-server.edge while still producing correct HTML. Pre-bundling
    // the family here, in this environment, is the same fix the integration
    // applies to `ssr`. Dev only; `astro build` does not run the optimizer.
    environments: {
      astro: {
        optimizeDeps: {
          include: [
            'react',
            'react/jsx-runtime',
            'react/jsx-dev-runtime',
            'react-dom',
            'react-dom/server',
          ],
        },
      },
      // A MID-REQUEST OPTIMIZER RELOAD BREAKS REACT SSR, AND THESE TWO ARE
      // WHAT TRIGGERED IT. Both are discovered by Vite's dep scanner DURING
      // the first render rather than at startup, which makes the optimizer
      // re-bundle and reload the module graph mid-flight. react-dom/server is
      // then holding a React instance from the previous pass, its hook
      // dispatcher reads null, and EVERY island fails to server-render:
      // "Invalid hook call" followed by "Cannot read properties of null
      // (reading 'useState')". The page still answers 200, so it looks like a
      // component bug rather than a build one, and the map simply sat at
      // "Loading the map..." forever.
      //
      // This is withastro/astro#17834, fixed upstream in @astrojs/cloudflare
      // by pre-bundling `astro/logger/json` when JSON logging is on. We cannot
      // take that release yet: the adapter is pinned at 14.2.4 because 14.2.5
      // demands a wrangler we do not carry (see CLAUDE.md rule 8). Listing the
      // deps here does the same job, at startup, with no version movement.
      //
      // Measured on this repo, one request to /course from a cold cache:
      //   without this block   3 optimizer reloads, 27 dispatcher warnings, 10 TypeErrors
      //   with it              0 reloads,            0 TypeErrors
      // Remove it when the adapter pin moves, and check those numbers again.
      //
      // `astro/logger/json` only loads when the dev server logs JSON, which is
      // what `astro dev --background` does, so a foreground terminal may never
      // show this. `astro/app/manifest` is not conditional.
      ssr: {
        optimizeDeps: {
          include: ['astro/app/manifest', 'astro/logger/json'],
        },
      },
      // Same class of problem, browser side and merely annoying rather than
      // broken: these are discovered when the first page loads, so the
      // optimizer re-bundles and the tab hard-reloads under you a second after
      // it settles. Pre-bundling them keeps the first load still.
      client: {
        optimizeDeps: {
          include: [
            'astro/virtual-modules/transitions-events.js',
            'astro/virtual-modules/transitions-router.js',
            'astro/virtual-modules/transitions-swap-functions.js',
            'astro/virtual-modules/transitions-types.js',
          ],
        },
      },
    },
    // -----------------------------------------------------------------------
    // ONE module instance per package
    // -----------------------------------------------------------------------
    // The studio now lives in this package (the nested studio/ package was
    // folded in 2026-08-28), so there is only one node_modules tree and this is
    // belt-and-braces rather than the load-bearing fix it was in presacademy.
    // Keep it anyway: it is cheap, and it also protects against a fork adding a
    // second resolution root. Two instances of styled-components means two
    // React contexts, and the ThemeProvider mounted by one is invisible to
    // useTheme in the other, which kills the signed-in Studio while leaving the
    // login screen (core code only) working.
    //
    // @sanity/icons is deliberately NOT here: sanity core wants v5 while
    // @sanity/ui v3 wants v3.8, and icons are stateless SVG components with no
    // React context, so two instances are harmless. Deduping them broke the
    // build (CogIcon is gone in v5).
    //
    // Verify after any Sanity dependency work:
    //   grep -l "errors.md#" dist/client/_astro/*.js   # must list ONE file
    resolve: {
      dedupe: [
        'react',
        'react-dom',
        'react-is',
        'styled-components',
        '@sanity/ui',
        '@sanity/client',
        'sanity',
        'rxjs',
      ],
    },
  },
  // NOTE: A previous attempt at `security.csp` shipped a hash-based CSP
  // meta tag. It got past Lighthouse's csp-xss check on paper, but Astro
  // missed at least one runtime-generated inline script (probably from
  // ClientRouter view-transitions) and one inline style, which the browser
  // then blocked — breaking theme bootstrap and various islands. The
  // current `public/_headers` carries a `frame-ancestors` CSP for the
  // Sanity iframe-pane preview, which is enough for the actual security
  // surface. Re-enabling a full CSP needs an audit of every inline script
  // (incl. ClientRouter's runtime scripts), or a switch to a nonce-based
  // SSR strategy. Not worth chasing for the cookie/csp-xss informational
  // warnings — our Lighthouse runs already score Best Practices 100.
});
