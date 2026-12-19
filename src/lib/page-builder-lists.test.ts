// Safe to edit by hand
// =============================================================================
// page-builder-lists - "Add a section" reaches every block, and the guides match it
// =============================================================================
// The Studio interface (card 241) finds a page's sections list by its block names: one has to
// end in "Section" (interface/sectionPicker/withSectionLists.ts). A list it does not recognise
// keeps Sanity's plain menu. It also swaps Sanity's "+ Add item" and the old "Insert a saved
// section" button for one window, so nothing an editor reads may still name those two.
// =============================================================================
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path: string) => readFileSync(new URL(`../sanity/${path}`, import.meta.url), 'utf8');

describe('page builder lists', () => {
  for (const file of ['sections', 'raceSections', 'richSections', 'builderSections']) {
    it(`${file}.ts: every block is named "...Section"`, () => {
      const source = read(`schemaTypes/${file}.ts`);
      const names = source
        .split('defineType({')
        .slice(1)
        .map((chunk) => chunk.match(/name: '([^']+)'/)?.[1] ?? '');
      assert.ok(names.length > 0, 'found no blocks to check');
      assert.deepEqual(
        names.filter((n) => !/[a-z]Section$/.test(n)),
        [],
      );
    });
  }

  for (const file of ['guides/content.ts', 'pageTemplates.ts', 'studio-tours.ts']) {
    it(`${file}: no step names a button the sections list no longer has`, () => {
      assert.doesNotMatch(read(file), /\+ Add item|Insert a saved section/);
    });
  }
});
