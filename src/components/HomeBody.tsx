'use client';

import { Box } from '@chakra-ui/react';

import { DailyDonationsChart } from '@/components/DailyDonationsChart';
import { EditionVideos } from '@/components/EditionVideos';
import { HomeCause } from '@/components/HomeCause';
import { LatestDonations } from '@/components/LatestDonations';
import { Section } from '@/components/Section';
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
      <Section label={t('sectionVideosIndex')}>
        <EditionVideos content={EDITION_CONTENT[2026]} vods={[]} />
      </Section>

      <Section label={t('sectionJourneyIndex')} tone="tint">
        <DailyDonationsChart />
      </Section>

      <Section label={t('sectionCauseIndex')} tone="band">
        <HomeCause />
      </Section>

      <Section label={t('sectionCastIndex')}>
        <WhoComing />
      </Section>

      <Section label={t('sectionDonationsIndex')} tone="subtle">
        <LatestDonations donations={donations} />
      </Section>
    </Box>
  );
}
