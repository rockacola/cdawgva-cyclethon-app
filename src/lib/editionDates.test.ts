import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatEventDates } from './editionDates.ts';

test('formats a same-year range like the 2026 masthead, in English and Japanese', () => {
  const dates = { end: '2025-04-27', start: '2025-04-13' };
  assert.equal(formatEventDates(dates, 'EN'), 'Apr 13 – Apr 27, 2025');
  assert.equal(formatEventDates(dates, 'JA'), '2025年4月13日〜4月27日');
});

test('the 2026 dates reproduce the existing masthead text', () => {
  const dates = { end: '2026-04-19', start: '2026-04-05' };
  assert.equal(formatEventDates(dates, 'EN'), 'Apr 5 – Apr 19, 2026');
  assert.equal(formatEventDates(dates, 'JA'), '2026年4月5日〜4月19日');
});

test('a range across a year boundary shows both years, and a single day is shown once', () => {
  assert.equal(
    formatEventDates({ end: '2025-01-03', start: '2024-12-30' }, 'EN'),
    'Dec 30, 2024 – Jan 3, 2025'
  );
  assert.equal(formatEventDates({ end: '2024-01-01', start: '2024-01-01' }, 'EN'), 'Jan 1, 2024');
});
