import type { DailyTotal } from './types';

// Data for the donations-per-day chart on the 2026 home and journey pages: one
// bar for donations before the event, one per event day, and one after.
export interface ChartRow {
  cumulative: number | null;
  day: string;
  dollars: number;
}

export type ChartRowKind = 'day' | 'post' | 'pre';

// Which kind of bar a row is, from its `day` label ("Pre", "Day 3", "Post").
export function chartRowKind(day: string | undefined): ChartRowKind {
  if (day === 'Pre') {
    return 'pre';
  }
  if (day === 'Post') {
    return 'post';
  }
  return 'day';
}

// The event days of one edition. Dates are YYYY-MM-DD and match the timezone in
// the stats payload (Asia/Tokyo).
export interface ChartRange {
  dayCount: number;
  // Day 1.
  startDate: string;
}

export const RANGE_2026: ChartRange = { dayCount: 15, startDate: '2026-04-05' };

const DAY_MS = 86_400_000;

function addDays(isoDate: string, days: number): string {
  return new Date(Date.parse(`${isoDate}T00:00:00Z`) + days * DAY_MS).toISOString().slice(0, 10);
}

export function buildChartData(
  dailyTotals: DailyTotal[],
  range: ChartRange = RANGE_2026
): ChartRow[] {
  const endDate = addDays(range.startDate, range.dayCount - 1);
  const byDate = new Map<string, number>();
  for (const entry of dailyTotals) {
    const usd = entry.by_currency['USD'];
    if (usd) {
      byDate.set(entry.date, usd.amount_cent / 100);
    }
  }

  let preDollars = 0;
  let postDollars = 0;
  for (const entry of dailyTotals) {
    const usd = entry.by_currency['USD'];
    if (!usd) {
      continue;
    }
    const dollars = usd.amount_cent / 100;
    if (entry.date < range.startDate) {
      preDollars += dollars;
    } else if (entry.date > endDate) {
      postDollars += dollars;
    }
  }

  let running = preDollars;
  const preEntry = { cumulative: running, day: 'Pre', dollars: preDollars };

  const dayEntries = Array.from({ length: range.dayCount }, (_, i) => {
    const dollars = byDate.get(addDays(range.startDate, i)) ?? 0;
    running += dollars;
    return { cumulative: running, day: `Day ${i + 1}`, dollars };
  });

  running += postDollars;
  const postEntry = { cumulative: running, day: 'Post', dollars: postDollars };

  const all = [preEntry, ...dayEntries, postEntry];
  const lastDataIdx = all.findLastIndex((e) => e.dollars > 0);
  return all.map((entry, i) => ({
    ...entry,
    cumulative: i > lastDataIdx ? null : entry.cumulative,
  }));
}
