// Foundation, edit with care
// =============================================================================
// What every share card is made of
// =============================================================================
// The cards are COMMITTED PNGs, rendered by hand with `npm run og:pages`. That
// keeps a browser out of the deploy path, and it means the pictures can fall
// behind the content with nothing to say so: change a page's SEO title in the
// Studio and its card keeps the old headline, forever, silently. The only
// person who would ever notice is whoever pastes the link into Facebook.
//
// So the INPUTS live here, in one place, and two callers share them:
//
//   generate-og-pages.mjs  renders each card and records what it rendered from
//   check-og-fresh.mjs     re-derives them and fails when the record disagrees
//
// The point of the shared module is that the check cannot drift from the thing
// it is checking. If these two derived their headlines separately, the check
// would eventually be testing its own copy of the logic rather than the
// generator's, which is the failure mode it exists to prevent.
//
// Deriving the inputs is CHEAP: four GROQ reads and some string work, no
// browser, no rendering. That is what makes the check affordable on every CI
// run. Reads are anonymous, verified 2026-09-13 against this dataset: pages,
// years, the home singleton and the race singleton all come back without a
// token, so CI needs only PUBLIC_SANITY_PROJECT_ID.
// =============================================================================

/**
 * An seoTitle is written for a browser TAB: "The Course | Stone Steps 50K", or
 * on the home page "Stone Steps 50K and 27K Trail Run | Mt. Airy Forest,
 * Cincinnati". The card takes the part before the bar only. What follows is the
 * site name (the painted mark already says it) or the place (the strap says it).
 */
export const headlineFor = (title) =>
  String(title)
    .split(/\s+\|\s+/)[0]
    .trim();

const dayOf = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/New_York',
  });

/**
 * The small line under every headline: the next race date, then the place.
 *
 * The date is drawn only while it is still to come, so a finished race is never
 * advertised. Cards are committed pictures, so after entering a new date in the
 * Studio (or once race day has gone by) run `npm run og:pages`; `og:check`
 * names the cards that are behind.
 */
export function strapFor(race, now = new Date()) {
  const where =
    [race?.venue, race?.city].filter(Boolean).join(', ') || 'Mt. Airy Forest, Cincinnati';
  const upcoming = race?.raceDate && new Date(race.raceDate) >= now;
  return upcoming ? `${dayOf(race.raceDate)} · ${where}` : where;
}

/**
 * The race photograph on each page's card: a file already on the site, named as
 * it was uploaded, and where the crop sits ("across% down%"). Chosen by eye:
 * adults only, no face cut by an edge or under the words. Year cards get none,
 * because no picture on the site is known to be from a given year.
 */
export const CARD_PHOTOS = {
  home: { file: 'stone-steps-climb.jpg', position: '40% 40%' },
  course: { file: 'mt-airy-forest.webp', position: '65% 50%' },
  records: { file: 'golden-singletrack.jpg', position: '50% 45%' },
  results: { file: 'runners-line-singletrack.jpg', position: '60% 40%' },
  contact: { file: 'stone-steps-crest.jpg', position: '50% 50%' },
};

/** The photo fields for one card, or nothing when the file is not on the site. */
export function photoFor(slug, assets) {
  const pick = Object.hasOwn(CARD_PHOTOS, slug) ? CARD_PHOTOS[slug] : null;
  const asset = pick && (assets ?? []).find((a) => a?.originalFilename === pick.file);
  return asset?.url ? { photo: asset.url, position: pick.position } : {};
}

/**
 * Every card the site ships, with the exact strings it is drawn from, in the
 * order they are rendered.
 *
 * `runners/<slug>` is deliberately absent: there are more than twelve hundred
 * of them and they fall back to og-default.png, which is the right trade.
 *
 * @param {import('@sanity/client').SanityClient} client
 * @returns {Promise<Array<{ slug: string, headline: string, strap: string, photo?: string, position?: string }>>}
 */
export async function collectOgInputs(client) {
  const [home, race, pages, years, assets] = await Promise.all([
    client.fetch(`*[_type == "homePage"][0]{ seoTitle }`).catch(() => null),
    client.fetch(`*[_type == "race"][0]{ name, venue, city, raceDate }`).catch(() => null),
    client
      .fetch(
        `*[_type == "page" && defined(slug.current)]{ "slug": slug.current, seoTitle, title } | order(slug asc)`,
      )
      .catch(() => []),
    client.fetch(`array::unique(*[_type == "raceResult"].year) | order(@ desc)`).catch(() => []),
    client
      .fetch(
        `*[_type == "sanity.imageAsset" && originalFilename in $files] | order(_id asc){ originalFilename, url }`,
        { files: Object.values(CARD_PHOTOS).map((p) => p.file) },
      )
      .catch(() => []),
  ]);

  const strap = strapFor(race);
  const rows = [];
  const add = (slug, title) =>
    rows.push({ slug, headline: headlineFor(title), strap, ...photoFor(slug, assets) });

  add('home', home?.seoTitle || "Cincinnati's longest running ultra marathon");
  for (const p of pages ?? []) add(p.slug, p.seoTitle || p.title || p.slug);
  add('results', `Every ${race?.name ?? 'Stone Steps'} result on file`);
  for (const year of years ?? []) {
    if (typeof year !== 'number') continue;
    add(`results-${year}`, `${year} results`);
  }

  return rows;
}
