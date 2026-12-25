'use client';

import { Box } from '@chakra-ui/react';

import { DailyDonationsChart } from '@/components/DailyDonationsChart';
import { EditionVideos } from '@/components/EditionVideos';
import { HomeCause } from '@/components/HomeCause';
import { LatestDonations } from '@/components/LatestDonations';
import { LedgerSection } from '@/components/LedgerSection';
import { WhoComing } from '@/components/WhoComing';
import { useTranslations } from '@/hooks/useTranslations';
import { EDITION_CONTENT } from '@/lib/editionContent';
import type { Donation } from '@/lib/types';

interface HomeBodyProps {
  donations: Donation[];
}

export function HomeBody({ donations }: HomeBodyProps) {
  const t = useTranslations('home');

  return (
    <Box data-testid="HomeBody" display="contents">
      <LedgerSection index={t('sectionVideosIndex')}>
        <EditionVideos content={EDITION_CONTENT[2026]} vods={[]} />
      </LedgerSection>

      <LedgerSection index={t('sectionJourneyIndex')}>
        <DailyDonationsChart />
      </LedgerSection>

      <LedgerSection index={t('sectionCauseIndex')}>
        <HomeCause />
      </LedgerSection>

      <LedgerSection index={t('sectionCastIndex')}>
        <WhoComing />
      </LedgerSection>

      <LedgerSection borderBottom={false} index={t('sectionDonationsIndex')}>
        <LatestDonations donations={donations} />
      </LedgerSection>
    </Box>
  );
}
