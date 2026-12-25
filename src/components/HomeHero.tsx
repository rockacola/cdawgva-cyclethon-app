'use client';

import { Box, HStack, Stack, Text } from '@chakra-ui/react';
import Image from 'next/image';

import { PageContainer } from '@/components/PageContainer';
import { StatsStrip } from '@/components/StatsStrip';
import { useCurrencyPrefix } from '@/hooks/useCurrencyPrefix';
import { useTranslations } from '@/hooks/useTranslations';
import { getTotalDonorCount, getTotalRaisedUSD } from '@/lib/donationUtils';
import { getCompletedDays, getTotalDistanceKm } from '@/lib/journey';
import type { DonationsStats } from '@/lib/types';

interface HomeHeroProps {
  stats: DonationsStats;
}

export function HomeHero({ stats }: HomeHeroProps) {
  const t = useTranslations('home');
  const currencyPrefix = useCurrencyPrefix();

  const dayCount = getCompletedDays().length;
  const totalDistanceKm = getTotalDistanceKm();
  const totalDonors = getTotalDonorCount(stats);
  const totalDonations = getTotalRaisedUSD(stats);

  return (
    <Box data-testid="HomeHero" py={{ base: 10, md: 16 }}>
      <PageContainer>
        {/* Masthead metadata row */}
        <HStack
          color="fg.subtle"
          justify="space-between"
          mb={{ base: 6, md: 8 }}
          textStyle="labelPlain"
        >
          <Text as="h1">CDawgVA Cyclethon 5</Text>
          <Text display={{ base: 'none', sm: 'block' }}>{t('eventDates')}</Text>
          <Text display={{ base: 'none', md: 'block' }}>{t('eventRoute')}</Text>
        </HStack>

        {/* Hero photo */}
        <Box
          _hover={{ filter: 'opacity(0.9)' }}
          aspectRatio={21 / 9}
          borderRadius="media"
          filter="opacity(0.85)"
          mb={{ base: 8, md: 10 }}
          overflow="hidden"
          position="relative"
          transition="filter 0.2s ease"
          w="100%"
        >
          <Image
            alt="CDawgVA cycling through Japan during Cyclethon 5"
            fill
            priority
            src="/images/2026/cyclethon-4-1.jpg"
            style={{
              filter: 'sepia(0.2)',
              objectFit: 'cover',
              objectPosition: 'center 10%',
            }}
          />
        </Box>

        <Stack gap={{ base: 5, md: 6 }} maxW="3xl">
          {/* Description */}
          <Text color="fg.muted" fontSize={{ base: 'md', md: 'lg' }} lineHeight={1.6} maxW="xl">
            {t('heroDescription')}
          </Text>
        </Stack>

        <StatsStrip
          items={[
            { label: t('statsDays'), value: dayCount.toLocaleString() },
            { label: t('statsDistance'), value: `${totalDistanceKm.toLocaleString()} km` },
            { label: t('statsDonors'), value: totalDonors.toLocaleString() },
            {
              label: t('statsDonations'),
              value: `${currencyPrefix}${totalDonations.toLocaleString()}`,
            },
          ]}
        />
      </PageContainer>
    </Box>
  );
}
