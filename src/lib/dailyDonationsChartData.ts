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

export const DAY_COUNT = 15;
// Date strings match the timezone in the stats payload (Asia/Tokyo)
export const EVENT_START_DATE = '2026-04-05'; // Day 1
export const EVENT_END_DATE = '2026-04-19'; // Day 15

export function buildChartData(dailyTotals: DailyTotal[]): ChartRow[] {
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
    if (entry.date < EVENT_START_DATE) {
      preDollars += dollars;
    } else if (entry.date > EVENT_END_DATE) {
      postDollars += dollars;
    }
  }

  let running = preDollars;
  const preEntry = { cumulative: running, day: 'Pre', dollars: preDollars };

  // Generate day date strings for map lookups — UTC-based generation is fine
  // since ISO date strings (YYYY-MM-DD) are timezone-agnostic keys
  const dayOneMs = Date.UTC(2026, 3, 5);
  const dayEntries = Array.from({ length: DAY_COUNT }, (_, i) => {
    const dateStr = new Date(dayOneMs + i * 86_400_000).toISOString().slice(0, 10);
    const dollars = byDate.get(dateStr) ?? 0;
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
