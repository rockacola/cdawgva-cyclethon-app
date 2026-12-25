import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatEventDates } from './editionDates.ts';

test('formats a date range in English and Japanese without timezone drift', () => {
  const dates = { end: '2025-04-27', start: '2025-04-13' };
  assert.equal(formatEventDates(dates, 'EN'), 'Apr 13, 2025 - Apr 27, 2025');
  assert.equal(formatEventDates(dates, 'JA'), '2025/04/13 - 2025/04/27');
});

test('a single day is shown once', () => {
  assert.equal(formatEventDates({ end: '2024-01-01', start: '2024-01-01' }, 'EN'), 'Jan 1, 2024');
});
