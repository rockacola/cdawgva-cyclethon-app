'use client';

import { Box, HStack, Text } from '@chakra-ui/react';

import { DonationsPerDayChart } from '@/components/DonationsPerDayChart';
import { EditionVideos } from '@/components/EditionVideos';
import { LatestDonations } from '@/components/LatestDonations';
import { LedgerSection } from '@/components/LedgerSection';
import { LegacyEditionSections } from '@/components/LegacyEditionSections';
import { StatsStrip } from '@/components/StatsStrip';
import { useCurrencyPrefix } from '@/hooks/useCurrencyPrefix';
import { useTranslations } from '@/hooks/useTranslations';
import { getTotalDonorCount, getTotalRaisedUSD } from '@/lib/donationUtils';
import type { LegacyEditionContent } from '@/lib/editionContent';
import { formatEventDates } from '@/lib/editionDates';
import type { Edition } from '@/lib/editions';
import { EDITION_VODS } from '@/lib/editionVods';
import type { Donation, DonationsStats } from '@/lib/types';
import { useLocaleContext } from '@/providers/LocaleProvider';

interface Props {
  content: LegacyEditionContent;
  donations: Donation[];
  edition: Edition;
  stats: DonationsStats;
}

// A finished edition (2022 to 2025), laid out like the 2026 home page: a
// masthead and a stats row, then the videos, the journey chart (with the route
// map when there is one) and the donations. Anything with no data yet is left out.
export function LegacyEditionOverview({ content, donations, edition, stats }: Props) {
  const th = useTranslations('home');
  const { resolvedLocale } = useLocaleContext();
  const currencyPrefix = useCurrencyPrefix();

  const datesText = content.dates ? formatEventDates(content.dates, resolvedLocale) : null;

  const vods = EDITION_VODS[edition.year] ?? [];
  const hasVideos =
    Boolean(content.recapVideoUrl || content.abroadInJapanVideoUrl) || vods.length > 0;

  const statItems = [
    { label: th('statsDays'), value: edition.dayCount.toLocaleString() },
    ...(content.distanceKm
      ? [{ label: th('statsDistance'), value: `${content.distanceKm.toLocaleString()} km` }]
      : []),
    { label: th('statsDonors'), value: getTotalDonorCount(stats).toLocaleString() },
    {
      label: th('statsDonations'),
      value: `${currencyPrefix}${getTotalRaisedUSD(stats).toLocaleString()}`,
    },
  ];

  const routeText = resolvedLocale === 'JA' ? (content.routeJa ?? content.route) : content.route;

  const range = content.dates
    ? {
        dayCount: edition.dayCount,
        startDate: content.dates.start,
      }
    : null;

  return (
    <Box data-testid="LegacyEditionOverview" display="contents">
      <Box borderBottomWidth="1px" py={{ base: 10, md: 16 }}>
        {/* Masthead */}
        <HStack
          color="fg.subtle"
          fontFamily="mono"
          fontSize="sm"
          justify="space-between"
          letterSpacing="widest"
          mb={{ base: 6, md: 8 }}
          textTransform="uppercase"
        >
          <Text as="h1">CDawgVA Cyclethon {edition.editionNumber}</Text>
          {datesText ? <Text display={{ base: 'none', sm: 'block' }}>{datesText}</Text> : null}
          {routeText ? <Text display={{ base: 'none', md: 'block' }}>{routeText}</Text> : null}
        </HStack>

        <StatsStrip items={statItems} />
      </Box>

      {hasVideos ? (
        <LedgerSection index={th('sectionVideosIndex')}>
          <EditionVideos content={content} vods={vods} />
        </LedgerSection>
      ) : null}

      <LedgerSection index={th('sectionJourneyIndex')}>
        {range ? (
          <DonationsPerDayChart
            dailyTotals={stats.stats.daily_totals}
            lineMinCeiling={0}
            range={range}
          />
        ) : null}
        <LegacyEditionSections content={content} />
      </LedgerSection>

      <LedgerSection borderBottom={false} index={th('sectionDonationsIndex')}>
        <LatestDonations donations={donations} />
      </LedgerSection>
    </Box>
  );
}
