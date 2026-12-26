'use client';

import { Box, Grid, Text } from '@chakra-ui/react';
import { useMemo } from 'react';

import { DonorName } from '@/components/DonorName';
import { useCurrencyPrefix } from '@/hooks/useCurrencyPrefix';
import { useTranslations } from '@/hooks/useTranslations';
import { TOP_DONORS_TABLE_END } from '@/lib/constants';
import { aggregateByDonor, formatAmountParts } from '@/lib/donationUtils';
import type { Donation } from '@/lib/types';

interface Props {
  donations: Donation[];
}

export function DonorLeaderboard({ donations }: Props) {
  const t = useTranslations('topDonors');
  const tc = useTranslations('common');
  const currencyPrefix = useCurrencyPrefix();
  const ranked = useMemo(
    () => aggregateByDonor(donations).slice(0, TOP_DONORS_TABLE_END),
    [donations]
  );

  if (ranked.length === 0) {
    return (
      <Text color="fg.muted" data-testid="DonorLeaderboard">
        {tc('noDataYet')}
      </Text>
    );
  }

  return (
    <Box data-testid="DonorLeaderboard">
      <Grid
        bg="bg.subtle"
        borderRadius="control"
        gap={5}
        gridTemplateColumns="36px 1fr auto"
        px={3}
        py={2.5}
      >
        <Text textStyle="labelMuted">#</Text>
        <Text textStyle="labelMuted">{t('donor')}</Text>
        <Text textAlign="right" textStyle="labelMuted">
          {t('total')}
        </Text>
      </Grid>

      {ranked.map((donor, i) => {
        const rank = i + 1;
        const isTop = rank <= 3;
        const { whole, cents } = formatAmountParts(donor.amount_cent, currencyPrefix);
        const giftsLabel =
          donor.count === 1
            ? t('donation', { count: donor.count.toLocaleString() })
            : t('donationPlural', { count: donor.count.toLocaleString() });

        return (
          <Grid
            alignItems="start"
            borderBottomWidth="1px"
            borderColor="border"
            borderRadius="control"
            gap={5}
            gridTemplateColumns="36px 1fr auto"
            key={donor.donor_name}
            px={3}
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
              <Text color="fg" textStyle="ui">
                <DonorName name={donor.donor_name} />
              </Text>
              <Text color="fg.subtle" mt={0.5} textStyle="caption">
                {giftsLabel}
              </Text>
            </Box>

            <Box textAlign="right">
              <Text fontSize="lg" fontWeight={600} textStyle="numeric">
                {whole}
                <Text as="span" color="fg.subtle" fontSize="xs">
                  {cents}
                </Text>
              </Text>
            </Box>
          </Grid>
        );
      })}
    </Box>
  );
}
