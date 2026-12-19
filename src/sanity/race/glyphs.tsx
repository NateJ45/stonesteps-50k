// Safe to edit by hand
// =============================================================================
// The race's menu icons: the same drawings as its icon plates, in one color
// =============================================================================
// The plates (src/assets/brand/studio-icon-*.svg) sit on cards and tables. In the
// menu they cannot: half of them are forest green and the menu is forest too. So
// the menu, Ctrl K and the lists draw these cut-outs in the color of the words.
// One style for all of them: solid shapes on a 24 box, details cut out of the
// shape, so a bib and a house look like they came from the same tin of paint.
// =============================================================================

import type { ComponentType } from 'react';

const glyph = (name: string, d: string): ComponentType => {
  const Glyph = () => (
    <svg
      data-sanity-icon={name}
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
  Glyph.displayName = `RaceGlyph(${name})`;
  return Glyph;
};

const hole = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;

// ---- The race's own ---------------------------------------------------------
export const BibGlyph = glyph(
  'race-bib',
  `M4 5h16a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 4 5z${hole(5.6, 8, 0.9)}${hole(18.4, 8, 0.9)}${hole(5.6, 16, 0.9)}${hole(18.4, 16, 0.9)}M8.5 9.5h7v5h-7z`,
);
export const TicketGlyph = glyph(
  'race-ticket',
  'M2.5 6h19v3.8a2.2 2.2 0 0 0 0 4.4V18h-19v-3.8a2.2 2.2 0 0 0 0-4.4zM14.6 8v1.8h1.6V8zM14.6 11.1v1.8h1.6v-1.8zM14.6 14.2V16h1.6v-1.8z',
);
export const StopwatchGlyph = glyph(
  'race-stopwatch',
  `M9.5 1.8h5v2.2h-1.4v1.1a8.3 8.3 0 1 1-2.2 0V4H9.500z${hole(12, 13.3, 5.9)}M11.100 9.200h1.800v3.600l2.700 1.500-.9 1.600-3.600-2.050z`,
);
export const PineGlyph = glyph(
  'race-pine',
  'M12 1.800l5.400 6.900h-2.600l4.200 5.300h-2.800l4 5H13.200v3.200h-2.400V19H3.800l4-5H5l4.200-5.300H6.600z',
);
export const HeartGlyph = glyph(
  'race-heart',
  'M12 21C6 16.800 2.500 13.500 2.500 9.200a5 5 0 0 1 9.500-2.200 5 5 0 0 1 9.500 2.200C21.500 13.500 18 16.800 12 21z',
);
export const MegaphoneGlyph = glyph(
  'race-megaphone',
  'M3 9h4.500L17 4v15l-9.500-5H3zM7 15.200l1.500 5.300h3l-1.200-4.200zM18.800 8.200a4 4 0 0 1 0 6.600z',
);
export const StepsGlyph = glyph(
  'race-steps',
  'M2.500 21v-4.800H7.200v-4.300h4.700V7.600h4.700V3.300h4.900V21z',
);
export const BoardGlyph = glyph(
  'race-board',
  'M3 4h18v4H3zM3 10h18v3H3zM3 15h13v3H3zM3 20h15v1.600H3z',
);
export const RunnerGlyph = glyph(
  'race-runner',
  `${hole(15, 4, 2.1)}M11.700 7.100c1.200-.4 2.200.100 2.900 1.200l1.200 1.900 2.800 1-.7 2-3.500-1.300-.9-1.200-1 3.300 2.700 2.500-.8 5.200-2.200-.3.600-4-3-2.700-.8 2.200-4.600 2-.9-2 3.700-1.600 1.700-5.200-1.700 1-.5 2.500-2.100-.4.700-3.500z`,
);

// ---- The plain ones, cut the same way ----------------------------------------
export const HouseGlyph = glyph(
  'race-house',
  'M12 2.800L22 11.500l-1.400 1.600L19 11.700V21h-5.200v-6h-3.600v6H5v-9.300l-1.600 1.400L2 11.500z',
);
export const BoltGlyph = glyph(
  'race-bolt',
  'M13.800 1.800L4.500 13.600h6l-1 8.600 10-12.200h-6.300z',
);
export const EnvelopeGlyph = glyph(
  'race-envelope',
  'M2.500 5h19v14h-19zM4.600 6.900v1.500L12 13.600l7.400-5.200V6.900L12 11.900z',
);
export const EyeGlyph = glyph(
  'race-eye',
  `M12 4.500c5 0 8.600 3.800 10 7.500-1.400 3.700-5 7.500-10 7.500S3.400 15.700 2 12c1.400-3.700 5-7.500 10-7.500z${hole(12, 12, 4.4)}${hole(12, 12, 2.3)}`,
);
export const PageGlyph = glyph(
  'race-page',
  'M5 2.500h9.500L19 7v14.500H5zM8 10v1.700h8V10zM8 13.500v1.700h8v-1.700zM8 17v1.700h5V17z',
);
export const DownloadGlyph = glyph(
  'race-download',
  'M10.500 2.500h3v8h4L12 16.500l-5.500-6h4zM3 15h2.800v3.700h12.400V15H21v6.500H3z',
);
export const MenuGlyph = glyph(
  'race-menu',
  'M2.500 4h19v16h-19zM4.500 6v3h15V6zM4.500 16.500V18h15v-1.500z',
);
export const StackGlyph = glyph('race-stack', 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z');
export const FlagGlyph = glyph(
  'race-flag',
  'M4.500 2.500h2.300v1.300H20l-3 4.700 3 4.700H6.800v8.300H4.500z',
);
export const CheckGlyph = glyph(
  'race-check',
  'M3 3h18v18H3zM7.600 11.200L6 12.900l4.300 4.200L18.200 8.600l-1.700-1.600-6.200 6.800z',
);
export const ChartGlyph = glyph(
  'race-chart',
  'M3 12h4.500v9H3zM9.750 3h4.500v18h-4.500zM16.500 8H21v13h-4.500z',
);
export const PictureGlyph = glyph(
  'race-picture',
  `M2.500 4h19v16h-19z${hole(7.5, 8.7, 1.7)}M4.500 17.800h15l-5-7.300-3.700 5-2.300-2.500z`,
);
export const SwatchGlyph = glyph(
  'race-swatch',
  `M12 2.500s6.800 7.400 6.800 12.200a6.800 6.800 0 0 1-13.600 0C5.200 9.900 12 2.500 12 2.500zM8 14.800a4 4 0 0 0 4 4v-1.800a2.200 2.200 0 0 1-2.200-2.200z`,
);
export const BinGlyph = glyph(
  'race-bin',
  'M9 2.500h6V4.500h5.500v2.300h-17V4.500H9zM5 8.500h14l-1.200 13H6.200zM9 11v8h1.700v-8zM13.300 11v8H15v-8z',
);
export const BookGlyph = glyph(
  'race-book',
  'M2.500 4c3.500-.6 6.300-.2 8.600 1.300v15c-2.300-1.500-5.100-1.900-8.600-1.300zM21.500 4c-3.500-.6-6.300-.2-8.600 1.300v15c2.300-1.500 5.100-1.900 8.600-1.300z',
);
export const TrophyGlyph = glyph(
  'race-trophy',
  'M6.500 3h11v1.800H21c0 4-1.400 6.200-4.200 6.700a5.500 5.500 0 0 1-3.500 2.800V17H17v4H7v-4h3.700v-2.700a5.500 5.500 0 0 1-3.500-2.800C4.400 11 3 8.800 3 4.800h3.500z',
);
export const ArrowsGlyph = glyph(
  'race-arrows',
  'M15 3.500l6 4.500-6 4.500V9.500H3v-3h12zM9 11.500v3h12v3H9v3L3 16z',
);
