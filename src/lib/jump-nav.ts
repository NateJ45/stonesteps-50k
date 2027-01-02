// Safe to edit by hand
// =============================================================================
// "On this page" chips for long builder pages (JumpNav.astro)
// =============================================================================
// /course/ runs to nine bands on a phone, and the thing a runner came for (the
// aid stations, the gear list, the map) can be eight screens down. A row of
// chips under the page header lets them jump straight there.
//
// WHICH SECTIONS GET A CHIP: every band after the page header that has an
// anchor made from a heading (src/lib/section-anchors.ts). A band with no
// heading keeps a numbered id and gets no chip, because a chip has to say where
// it goes.
//
// THE LABEL is the band's eyebrow ("Elevation", "The map", "Kit"), which is
// short by design, and falls back to the heading. A few block types say better
// what they are for than what their eyebrow says: the distance tickets end the
// course page with the eyebrow "Ready?", and the chip there reads "Register".
//
// SHOWN ONLY when there are at least MIN_ITEMS chips. On a four-band page the
// chips would be most of a screen's worth of links to things already in view.
//
// Pure, so it is unit-tested (jump-nav.test.ts).
// =============================================================================

export const MIN_ITEMS = 5;

/** Block types whose chip label says what the band is for, not its eyebrow. */
const TYPE_LABELS: Record<string, string> = {
  distanceTicketsSection: 'Register',
};

/** Block types that never get a chip (the page's own header band). */
const SKIP_TYPES = new Set(['pageHeaderSection', 'heroSection', 'raceHeroSection']);

export type JumpItem = { id: string; label: string };

type Row = { block: unknown; headingId: string; named: boolean };

const text = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);

/** The chips for a page, or an empty list when the page is too short to need them. */
export function jumpItems(rows: readonly Row[], entryOpen = true): JumpItem[] {
  const items: JumpItem[] = [];
  for (const { block, headingId, named } of rows) {
    const b = (block ?? {}) as Record<string, unknown>;
    const type = typeof b._type === 'string' ? b._type : '';
    if (!named || SKIP_TYPES.has(type)) continue;
    // Between races there is nothing to register for; the tickets show prices.
    const typeLabel =
      !entryOpen && type === 'distanceTicketsSection' ? 'Prices' : TYPE_LABELS[type];
    const label = typeLabel ?? text(b.eyebrow) ?? text(b.heading) ?? text(b.headline);
    if (label) items.push({ id: headingId, label });
  }
  return items.length >= MIN_ITEMS ? items : [];
}
