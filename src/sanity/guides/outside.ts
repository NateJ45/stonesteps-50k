// Safe to edit by hand
// =============================================================================
// Names in this site's guides that are NOT in this Studio (PORTS.md card 242)
// =============================================================================
// src/lib/guide-wording.test.ts fails when a guide puts a button, menu or screen in
// backticks that this Studio does not have. A few guides name things on a phone or on
// another website: list those here, by guide, so the test knows they are meant.
// =============================================================================

export const OUTSIDE_NAMES: Record<string, string[]> = {
  // Safari's and Chrome's own words for putting a website on the home screen.
  'studio-on-your-phone': [
    'Share',
    'Add to Home Screen',
    'Add to Home screen',
    'Add',
    'Install app',
    'Install',
  ],
};
