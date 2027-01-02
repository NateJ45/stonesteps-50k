import { test } from 'node:test';
import assert from 'node:assert/strict';
import { jumpItems, MIN_ITEMS } from './jump-nav.ts';

const row = (block: Record<string, unknown>, id: string, named = true) => ({
  block,
  headingId: id,
  named,
});

const course = [
  row(
    { _type: 'pageHeaderSection', eyebrow: 'The course', headline: 'Big and small loops' },
    'big',
  ),
  row({ _type: 'loopCardSection', eyebrow: 'Loop order', headline: 'Long, short' }, 'long-short'),
  row({ _type: 'elevationSection', eyebrow: 'Elevation', headline: 'Saw teeth' }, 'saw'),
  row({ _type: 'courseMapSection', eyebrow: 'The map', headline: 'Where it goes' }, 'where'),
  row({ _type: 'gearSection', eyebrow: '  ', headline: 'What to bring' }, 'bring'),
  row({ _type: 'quoteSection' }, 'course-6', false),
  row({ _type: 'distanceTicketsSection', eyebrow: 'Ready?', headline: 'Two distances' }, 'two'),
];

test('skips the header band and unnamed bands, labels from eyebrow then heading', () => {
  assert.deepEqual(jumpItems(course), [
    { id: 'long-short', label: 'Loop order' },
    { id: 'saw', label: 'Elevation' },
    { id: 'where', label: 'The map' },
    { id: 'bring', label: 'What to bring' },
    { id: 'two', label: 'Register' },
  ]);
});

test('between races the tickets chip says Prices, not Register', () => {
  assert.equal(jumpItems(course, false).at(-1)?.label, 'Prices');
});

test(`a page with fewer than ${MIN_ITEMS} chips gets none`, () => {
  assert.deepEqual(jumpItems(course.slice(0, 4)), []);
  assert.deepEqual(jumpItems([]), []);
});

test('a band with neither eyebrow nor heading gets no chip', () => {
  const rows = [...course, row({ _type: 'imageTextSection' }, 'x')];
  assert.equal(jumpItems(rows).length, 5);
});
