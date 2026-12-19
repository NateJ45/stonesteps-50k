// Safe to edit by hand
// =============================================================================
// This site's pictures of the Studio for the Site Guide (PORTS.md card 130)
// =============================================================================
// A guide asks for a picture by KEY, so the guide text stays the same on every
// site while each site draws its own screenshots:
//
//     { kind: 'shot', key: 'publish-button' }          // in guides/content.ts
//
// and this file says what that key shows on THIS site: the image in
// public/guide-shots/ and the marks laid over it. A key with no entry here
// falls back to the wireframe drawing (public/guide-shots/example-editor.svg),
// so a guide never shows a hole. Adding a capture is: save a WebP under
// public/guide-shots/ (crop to the useful part, cover any avatar or personal
// name, under about 150 KB), add its entry below, and the guide picks it up.
//
// Positions are PERCENT of the picture, so a recapture at another size keeps
// its marks. To place one from a capture, divide the pixel position inside the
// cropped image by its width or height and multiply by 100. See
// docs/agent/studio-kit.md ("Real captures in the guides") for the recipe, and
// src/lib/guide-shots.test.ts for what is checked (the file exists, the alt text
// is there, the marks sit inside the picture).
//
// Shape of an entry: GuideShotData in src/lib/studio-look.ts.
// =============================================================================

import type { GuideShotData } from '../../lib/studio-look.ts';

// Taken 2026-12-19 on the test bench, light, at 390 wide with the clock set to race week.
// The pictures of the Studio before its new interface are gone; the ones still wanted are in
// docs/PENDING.md 1y.
export const GUIDE_SHOTS: Record<string, GuideShotData> = {
  'quick-update-tiles': {
    src: '/guide-shots/quick-update-tiles.webp',
    alt: 'Quick update on a phone in race week: big buttons for a race-week notice, an urgent change on race day, and changing the start time or parking.',
    width: 390,
    height: 482,
    marks: [
      { kind: 'ring', x: 4.1, y: 1.5, w: 91.8, h: 31.4 },
      { kind: 'stone', x: 5.4, y: 2.7, label: 'Race week: parking, bib pickup, the weather.' },
      { kind: 'ring', x: 4.1, y: 62.2, w: 91.8, h: 36.6 },
      { kind: 'stone', x: 5.4, y: 63.4, label: 'The start time or the parking moved.' },
    ],
  },
};
