'use client';

import { Box } from '@chakra-ui/react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, YAxis } from 'recharts';

import { DonationBarChartTooltip } from '@/components/DonationBarChartTooltip';
import type { ActivityBucket } from '@/hooks/useActivityBuckets';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { CHART_COLORS } from '@/lib/chartColors';
import { formatTime, timezoneToIANA } from '@/lib/timezoneUtils';
import { useTimezoneContext } from '@/providers/TimezoneProvider';

// How long the bars take to rise in
const ANIMATION_MS = 700;

const BUCKET_SECONDS = 15 * 60;

/**
 * Exponent for the power scale applied to bar heights.
 * 1.0 = linear (no compression), 0.5 = square root, 0.3 = heavy compression.
 */
const SCALE_EXPONENT = 0.7;

/**
 * How much of the container height the tallest bar fills.
 * 1.0 = touches the top, 0.9 = 90% height, 0.75 = 75% height.
 */
const BAR_HEIGHT_RATIO = 0.92;

/**
 * Minimum Y-axis ceiling in cents so small donations don't look oversized at off-peak.
 */
const MIN_Y_AXIS_CENTS = 100_000; // $1,000

interface Props {
  buckets: ActivityBucket[];
  height?: number;
}

export function DonationBarChart({ buckets, height = 90 }: Props) {
  const reducedMotion = usePrefersReducedMotion();
  const { timezoneMode } = useTimezoneContext();

  const barColor = CHART_COLORS.bar;
  const barColorActive = CHART_COLORS.barActive;
  const tooltipBg = CHART_COLORS.tooltipBg;
  const tooltipBorder = CHART_COLORS.tooltipBorder;
  const tooltipText = CHART_COLORS.tooltipText;

  const logScale = (v: number) => Math.pow(v, SCALE_EXPONENT);
  const scaledBuckets = buckets.map((b) => ({ ...b, scaledAmount: logScale(b.amountCent) }));

  const minScaled = logScale(MIN_Y_AXIS_CENTS);
  const maxScaled = Math.max(...scaledBuckets.map((b) => b.scaledAmount), minScaled);
  const yAxisMax = maxScaled / BAR_HEIGHT_RATIO;
  const timeZone = timezoneToIANA(timezoneMode);

  return (
    <Box data-testid="DonationBarChart" display="contents">
      <ResponsiveContainer height={height} width="100%">
        <BarChart data={scaledBuckets} margin={{ bottom: 0, left: 0, right: 0, top: 4 }}>
          <YAxis domain={[0, yAxisMax]} hide />
          <Tooltip
            content={(props) => {
              const timestamp = (props.payload?.[0]?.payload as { timestamp?: number } | undefined)
                ?.timestamp;
              const endLabel =
                timestamp !== undefined ? formatTime(timestamp + BUCKET_SECONDS, timeZone) : '';
              return (
                <DonationBarChartTooltip
                  {...props}
                  bg={tooltipBg}
                  borderColor={tooltipBorder}
                  endLabel={endLabel}
                  textColor={tooltipText}
                />
              );
            }}
            cursor={{ fill: CHART_COLORS.cursor }}
          />
          <Bar
            activeBar={{ fill: barColorActive }}
            animationDuration={ANIMATION_MS}
            dataKey="scaledAmount"
            fill={barColor}
            isAnimationActive={!reducedMotion}
            radius={[2, 2, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
}
