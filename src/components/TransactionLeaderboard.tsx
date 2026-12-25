'use client';

import { Box, Grid, Text } from '@chakra-ui/react';
import { useMemo } from 'react';

import { DonorName } from '@/components/DonorName';
import { useCurrencyPrefix } from '@/hooks/useCurrencyPrefix';
import { useFormatDayLabel } from '@/hooks/useFormatDayLabel';
import { useTranslations } from '@/hooks/useTranslations';
import { TOP_DONORS_TABLE_END } from '@/lib/constants';
import { formatAmountParts, topByTransaction } from '@/lib/donationUtils';
import type { Donation } from '@/lib/types';

interface Props {
  donations: Donation[];
}

export function TransactionLeaderboard({ donations }: Props) {
  const t = useTranslations('topDonors');
  const tc = useTranslations('common');
  const formatDayLabel = useFormatDayLabel();
  const currencyPrefix = useCurrencyPrefix();
  const ranked = useMemo(
    () => topByTransaction(donations).slice(0, TOP_DONORS_TABLE_END),
    [donations]
  );

  if (ranked.length === 0) {
    return (
      <Text color="fg.muted" data-testid="TransactionLeaderboard">
        {tc('noDataYet')}
      </Text>
    );
  }

  return (
    <Box data-testid="TransactionLeaderboard">
      <Grid
        borderBottomWidth="1px"
        borderColor="fg"
        gap={5}
        gridTemplateColumns="36px 1fr auto"
        pb={2.5}
      >
        <Text textStyle="labelMuted">#</Text>
        <Text textStyle="labelMuted">
          {t('donor')} · {t('comment')}
        </Text>
        <Text textAlign="right" textStyle="labelMuted">
          {t('amount')} · {t('when')}
        </Text>
      </Grid>

      {ranked.map((d, i) => {
        const rank = i + 1;
        const isTop = rank <= 3;
        const { whole, cents } = formatAmountParts(d.amount_cent, currencyPrefix);
        const dayLabel = formatDayLabel(d.completed_at);

        return (
          <Grid
            alignItems="start"
            borderBottomWidth="1px"
            borderColor="border"
            gap={5}
            gridTemplateColumns="36px 1fr auto"
            key={d.id}
            py={4}
          >
            <Text
              color={isTop ? 'accent.fg' : 'fg.subtle'}
              fontSize="xl"
              fontVariantNumeric="tabular-nums"
              textStyle="heading"
            >
              {rank.toString().padStart(2, '0')}
            </Text>

            <Box>
              <Text fontSize="sm" fontWeight={500}>
                <DonorName name={d.donor_name} />
              </Text>
              {d.donor_comment ? (
                <Text color="fg.muted" fontSize="sm" fontStyle="italic" lineHeight={1.45} mt={1}>
                  &ldquo;{d.donor_comment}&rdquo;
                </Text>
              ) : (
                <Text color="fg.subtle" fontStyle="italic" mt={0.5} textStyle="caption">
                  {t('noComment')}
                </Text>
              )}
            </Box>

            <Box textAlign="right">
              <Text
                color="accent.fg"
                fontSize="lg"
                fontVariantNumeric="tabular-nums"
                textStyle="heading"
              >
                {whole}
                <Text as="span" color="fg.subtle" fontSize="xs">
                  {cents}
                </Text>
              </Text>
              <Text color="fg.subtle" mt={0.5} textStyle="caption">
                {dayLabel}
              </Text>
            </Box>
          </Grid>
        );
      })}
    </Box>
  );
}
