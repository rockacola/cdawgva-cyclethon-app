'use client';

import { DonationsPerDayChart } from '@/components/DonationsPerDayChart';
import { useDailyTotals } from '@/hooks/useDailyTotals';
import { RANGE_2026 } from '@/lib/dailyDonationsChartData';

// The 2026 donations chart: loads the totals itself (client side, so it stays
// fresh) and uses 2026's dates. Finished editions pass their server-fetched
// stats to DonationsPerDayChart directly.
export function DailyDonationsChart() {
  const { dailyTotals, isLoading } = useDailyTotals();
  return (
    <DonationsPerDayChart dailyTotals={dailyTotals} isLoading={isLoading} range={RANGE_2026} />
  );
}
