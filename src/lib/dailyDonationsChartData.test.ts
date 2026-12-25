import assert from 'node:assert/strict';
import { test } from 'node:test';

import { buildChartData, chartRowKind } from './dailyDonationsChartData.ts';

const entry = (date: string, usd: number) => ({
  by_currency: { USD: { amount_cent: Math.round(usd * 100), count: 1 } },
  cumulative_by_currency: {},
  date,
});

test('builds a pre-event row, 15 day rows and a post-event row', () => {
  const rows = buildChartData([
    entry('2026-03-23', 1000.5),
    entry('2026-04-04', 811.2),
    entry('2026-04-05', 119000),
    entry('2026-04-19', 400000),
    entry('2026-04-20', 5000),
    entry('2026-08-24', 4810.87),
  ]);

  assert.equal(rows.length, 17);
  assert.deepEqual(rows[0], { cumulative: 1811.7, day: 'Pre', dollars: 1811.7 });
  assert.equal(rows[1].day, 'Day 1');
  assert.equal(rows[1].dollars, 119000);
  assert.equal(rows[15].day, 'Day 15');
  assert.equal(rows[15].dollars, 400000);
  assert.equal(rows[16].day, 'Post');
  assert.ok(Math.abs(rows[16].dollars - 9810.87) < 0.001);
  assert.ok(Math.abs((rows[16].cumulative ?? 0) - (1811.7 + 119000 + 400000 + 9810.87)) < 0.001);
});

test('builds the rows for a shorter edition from its own start date and day count', () => {
  const rows = buildChartData(
    [
      entry('2022-08-28', 20),
      entry('2022-08-29', 23743.01),
      entry('2022-09-05', 109332),
      entry('2022-09-06', 1770),
      entry('2022-11-05', 500),
    ],
    { dayCount: 8, startDate: '2022-08-29' }
  );

  assert.equal(rows.length, 10);
  assert.deepEqual(rows[0], { cumulative: 20, day: 'Pre', dollars: 20 });
  assert.equal(rows[1].day, 'Day 1');
  assert.ok(Math.abs(rows[1].dollars - 23743.01) < 0.001);
  assert.equal(rows[8].day, 'Day 8');
  assert.equal(rows[8].dollars, 109332);
  assert.equal(rows[9].day, 'Post');
  assert.equal(rows[9].dollars, 2270);
});

test('tells the three kinds of bar apart', () => {
  assert.equal(chartRowKind('Pre'), 'pre');
  assert.equal(chartRowKind('Post'), 'post');
  assert.equal(chartRowKind('Day 7'), 'day');
  assert.equal(chartRowKind(undefined), 'day');
});
