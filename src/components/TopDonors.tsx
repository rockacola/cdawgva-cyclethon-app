'use client';

import { Box, Grid, SimpleGrid, Text } from '@chakra-ui/react';
import { useMemo } from 'react';

import { DonorLeaderboard } from '@/components/DonorLeaderboard';
import { PageContainer } from '@/components/PageContainer';
import { PageHeader } from '@/components/PageHeader';
import { TransactionLeaderboard } from '@/components/TransactionLeaderboard';
import { useDonations } from '@/contexts/DonationsContext';
import { useCurrencyPrefix } from '@/hooks/useCurrencyPrefix';
import { useDonationsPolling } from '@/hooks/useDonationsPolling';
import { useFormatDayLabel } from '@/hooks/useFormatDayLabel';
import { useTranslations } from '@/hooks/useTranslations';
import { DONATION_REFETCH_INTERVAL } from '@/lib/constants';
import { aggregateByDonor, formatAmountParts, topByTransaction } from '@/lib/donationUtils';
import type { Donation } from '@/lib/types';

function computeStats(donations: Donation[]) {
  if (donations.length === 0) {
    return null;
  }

  const byDonor = aggregateByDonor(donations);
  const byTransaction = topByTransaction(donations);

  const sorted = donations.map((d) => d.amount_cent).sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const medianCent =
    sorted.length % 2 === 0 ? Math.round((sorted[mid - 1] + sorted[mid]) / 2) : sorted[mid];

  const under25Count = donations.filter((d) => d.amount_cent < 2500).length;
  const under25Pct = Math.round((under25Count / donations.length) * 100);

  return {
    medianCent,
    topDonor: byDonor[0],
    topTransaction: byTransaction[0],
    under25Count,
    under25Pct,
  };
}

export function TopDonors() {
  const t = useTranslations('topDonors');
  const formatDayLabel = useFormatDayLabel();
  const { donations } = useDonations();
  const currencyPrefix = useCurrencyPrefix();
  useDonationsPolling(DONATION_REFETCH_INTERVAL);

  const stats = useMemo(() => computeStats(donations), [donations]);

  const topDonorAmount = stats
    ? formatAmountParts(stats.topDonor.amount_cent, currencyPrefix)
    : null;
  const topTxAmount = stats
    ? formatAmountParts(stats.topTransaction.amount_cent, currencyPrefix)
    : null;
  const medianAmount = stats ? formatAmountParts(stats.medianCent, currencyPrefix) : null;

  const topTxDayLabel = stats ? formatDayLabel(stats.topTransaction.completed_at) : null;

  return (
    <Box data-testid="TopDonors">
      {/* ── Page header ───────────────────────────── */}
      <PageHeader>
        <Text mb={4} textStyle="label">
          {t('sectionLabel')}
        </Text>

        <Text as="h1" textStyle="display">
          {t('headline')}{' '}
          <Box as="em" color="accent.fg" fontStyle="normal">
            {t('headlineAccent')}
          </Box>
        </Text>

        <Text maxW="2xl" mt={5} textStyle="body">
          {t('description')}
        </Text>
      </PageHeader>
      <PageContainer>
        {/* ── Top-line stats ────────────────────────── */}
        {stats && topDonorAmount && topTxAmount && medianAmount ? (
          <Box py={8}>
            <SimpleGrid columns={{ base: 2, md: 4 }} gap={4}>
              <Box layerStyle="cardTint">
                <Text textStyle="caption">{t('topDonorTotal')}</Text>
                <Text
                  fontSize={{ base: '18px', md: '32px' }}
                  mt={1}
                  textStyle="headingTight"
                  whiteSpace="nowrap"
                >
                  {topDonorAmount.whole}
                  <Text as="span" color="fg.subtle" fontSize="sm" textStyle="numeric">
                    {topDonorAmount.cents}
                  </Text>
                </Text>
                <Text color="fg.subtle" mt={1} textStyle="caption">
                  {stats.topDonor.donor_name} ·{' '}
                  {stats.topDonor.count === 1
                    ? t('donation', { count: stats.topDonor.count.toLocaleString() })
                    : t('donationPlural', { count: stats.topDonor.count.toLocaleString() })}
                </Text>
              </Box>

              <Box layerStyle="cardTint">
                <Text textStyle="caption">{t('biggestSingleGift')}</Text>
                <Text
                  fontSize={{ base: '18px', md: '32px' }}
                  mt={1}
                  textStyle="headingTight"
                  whiteSpace="nowrap"
                >
                  {topTxAmount.whole}
                  <Text as="span" color="fg.subtle" fontSize="sm" textStyle="numeric">
                    {topTxAmount.cents}
                  </Text>
                </Text>
                <Text color="fg.subtle" mt={1} textStyle="caption">
                  {stats.topTransaction.donor_name} · {topTxDayLabel}
                </Text>
              </Box>

              <Box layerStyle="cardTint">
                <Text textStyle="caption">{t('medianGift')}</Text>
                <Text
                  fontSize={{ base: '18px', md: '32px' }}
                  mt={1}
                  textStyle="headingTight"
                  whiteSpace="nowrap"
                >
                  {medianAmount.whole}
                  <Text as="span" color="fg.subtle" fontSize="sm" textStyle="numeric">
                    {medianAmount.cents}
                  </Text>
                </Text>
              </Box>

              <Box layerStyle="cardTint">
                <Text textStyle="caption">{t('under25Gifts')}</Text>
                <Text
                  fontSize={{ base: '18px', md: '32px' }}
                  mt={1}
                  textStyle="headingTight"
                  whiteSpace="nowrap"
                >
                  {stats.under25Pct}
                  <Text as="span" color="fg.subtle" fontSize="lg" textStyle="numeric">
                    %
                  </Text>
                </Text>
                <Text color="fg.subtle" mt={1} textStyle="caption">
                  {t('donationPlural', { count: stats.under25Count.toLocaleString() })}
                </Text>
              </Box>
            </SimpleGrid>
          </Box>
        ) : null}

        {/* ── Two-column leaderboards ────────────────── */}
        <Grid
          gap={{ base: 10, md: 16 }}
          py={{ base: 8, md: 10 }}
          templateColumns={{ base: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' }}
        >
          <Box>
            <Text mb={5} textStyle="label">
              {t('leaderboardByDonor')}
            </Text>
            <DonorLeaderboard donations={donations} />
          </Box>

          <Box>
            <Text mb={5} textStyle="label">
              {t('leaderboardSingleBiggest')}
            </Text>
            <TransactionLeaderboard donations={donations} />
          </Box>
        </Grid>
      </PageContainer>
    </Box>
  );
}
