import assert from 'node:assert/strict';
import { test } from 'node:test';

import { EDITION_CONTENT } from './editionContent.ts';
import { EDITIONS } from './editions.ts';

const DAY_MS = 86_400_000;

test('each legacy edition date range spans exactly its registered day count', () => {
  for (const edition of EDITIONS) {
    const dates = EDITION_CONTENT[edition.year]?.dates;
    if (!dates) {
      continue;
    }
    const days = (Date.parse(dates.end) - Date.parse(dates.start)) / DAY_MS + 1;
    assert.equal(days, edition.dayCount, `${edition.year} spans ${days} days`);
    assert.match(dates.start, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test('the four legacy editions all have dates', () => {
  for (const year of [2022, 2023, 2024, 2025]) {
    assert.ok(EDITION_CONTENT[year]?.dates, `${year} has dates`);
  }
});
