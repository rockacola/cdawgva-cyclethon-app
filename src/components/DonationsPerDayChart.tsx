'use client';

import { Box, Center, Spinner, useBreakpointValue } from '@chakra-ui/react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { NameType, Payload, ValueType } from 'recharts/types/component/DefaultTooltipContent';
import type { TooltipProps } from 'recharts/types/component/Tooltip';

import { useColorModeValue } from '@/components/ui/color-mode';
import { useCurrencyPrefix } from '@/hooks/useCurrencyPrefix';
import { useTranslations } from '@/hooks/useTranslations';
import { buildChartData, chartRowKind } from '@/lib/dailyDonationsChartData';
import type { ChartRange } from '@/lib/dailyDonationsChartData';
import type { DailyTotal } from '@/lib/types';

const fmt = (v: number, currencyPrefix: string) =>
  `${currencyPrefix}${Number(v).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;

interface ChartTooltipExtraProps {
  bg: string;
  borderColor: string;
  textColor: string;
}

function ChartTooltip({
  active,
  bg,
  borderColor,
  payload,
  textColor,
}: TooltipProps<ValueType, NameType> &
  ChartTooltipExtraProps & { payload?: readonly Payload<ValueType, NameType>[] }) {
  const currencyPrefix = useCurrencyPrefix();
  const t = useTranslations('donationChart');

  if (!active || !payload?.length) {
    return null;
  }
  const daily = Number(payload.find((p) => p.dataKey === 'dollars')?.value ?? 0);
  if (daily === 0) {
    return null;
  }
  const rawTotal = payload.find((p) => p.dataKey === 'cumulative')?.value;
  const total = rawTotal !== null ? Number(rawTotal) : null;
  // The chart has a bar before the event, one per event day, and one after.
  const kind = chartRowKind((payload[0]?.payload as { day?: string } | undefined)?.day);
  const isPre = kind === 'pre';
  const label = isPre ? t('preEvent') : kind === 'post' ? t('postEvent') : t('daily');
  return (
    <div
      style={{
        background: bg,
        border: `1px solid ${borderColor}`,
        borderRadius: 4,
        color: textColor,
        fontSize: 12,
        padding: '6px 10px',
      }}
    >
      <div style={{ display: 'flex', gap: 16, justifyContent: 'space-between' }}>
        <span>{label}</span>
        <span>{fmt(daily, currencyPrefix)}</span>
      </div>
      {total !== null && !isPre && (
        <div style={{ display: 'flex', gap: 16, justifyContent: 'space-between', marginTop: 6 }}>
          <span>{t('total')}</span>
          <span>{fmt(total, currencyPrefix)}</span>
        </div>
      )}
    </div>
  );
}

interface Props {
  dailyTotals: DailyTotal[];
  isLoading?: boolean;
  // Smallest height the running-total line is scaled against. A live edition
  // keeps it at a million so a small early total does not stretch to the full
  // height. A finished edition passes 0 so its line fills the chart.
  lineMinCeiling?: number;
  range: ChartRange;
}

// Donations per day for one edition: a bar before the event, one per event day
// and one after, with the running total as a line.
export function DonationsPerDayChart({
  dailyTotals,
  isLoading = false,
  lineMinCeiling = 1_000_000,
  range,
}: Props) {
  const barSize = useBreakpointValue({ base: 12, md: 18 });
  const barColor = useColorModeValue('#e8b49c', '#c47840');
  const barColorActive = useColorModeValue('#d94a1f', '#e8633a');
  const lineColor = useColorModeValue('#d94a1f', '#e8633a');
  const tooltipBg = useColorModeValue('#f6f1e7', '#2a1f1a');
  const tooltipBorder = useColorModeValue('#dcd3bf', '#4a3830');
  const tooltipText = useColorModeValue('#1a1614', '#f0e8d8');
  const chartBg = useColorModeValue('#f6f1e7', '#1e1510');
  const gridColor = useColorModeValue('rgba(0,0,0,0.07)', 'rgba(255,255,255,0.07)');
  const tickColor = useColorModeValue('#9a8f83', '#6e5f52');

  if (isLoading) {
    return (
      <Center data-testid="DonationsPerDayChart" height={240} width="100%">
        <Spinner color="fg.subtle" />
      </Center>
    );
  }

  const data = buildChartData(dailyTotals, range);

  // Scale bar axis so the tallest bar fills 75% of the chart height
  const maxDollars = Math.max(...data.map((d) => d.dollars));
  const barAxisMax = maxDollars > 0 ? maxDollars / 0.75 : 1;

  return (
    <Box bg={chartBg} borderRadius="embed" data-testid="DonationsPerDayChart" px={2} py={3}>
      <ResponsiveContainer height={240} width="100%">
        <ComposedChart data={data} margin={{ bottom: 0, left: 0, right: 0, top: 8 }}>
          <CartesianGrid stroke={gridColor} strokeDasharray="2 4" vertical={false} />
          <YAxis domain={[0, barAxisMax]} hide yAxisId="bars" />
          <YAxis
            domain={[0, (max: number) => Math.max(max, lineMinCeiling)]}
            hide
            orientation="right"
            yAxisId="line"
          />
          <XAxis
            axisLine={false}
            dataKey="day"
            tick={{ fill: tickColor, fontSize: 10 }}
            tickFormatter={(val: string) => {
              if (val === 'Pre' || val === 'Post') {
                return val;
              }
              const match = val.match(/^Day (\d+)$/);
              if (!match) {
                return '';
              }
              const n = parseInt(match[1]);
              return n % 2 === 1 ? String(n) : '';
            }}
            tickLine={false}
          />
          <Tooltip
            content={(props) => (
              <ChartTooltip
                {...props}
                bg={tooltipBg}
                borderColor={tooltipBorder}
                textColor={tooltipText}
              />
            )}
            cursor={{ fill: 'transparent' }}
          />
          <Line
            dataKey="cumulative"
            dot={false}
            stroke={lineColor}
            strokeWidth={2}
            type="monotone"
            yAxisId="line"
          />
          <Bar
            activeBar={{ fill: barColorActive }}
            barSize={barSize}
            dataKey="dollars"
            fill={barColor}
            radius={[2, 2, 0, 0]}
            yAxisId="bars"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </Box>
  );
}
