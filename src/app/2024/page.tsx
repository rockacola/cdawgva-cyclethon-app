import type { Metadata } from 'next';

import { LegacyEditionOverview } from '@/components/LegacyEditionOverview';
import { PageContainer } from '@/components/PageContainer';
import { getArchivedDonationsStatsUrl } from '@/lib/constants';
import { EDITION_CONTENT } from '@/lib/editionContent';
import { getEdition } from '@/lib/editions';
import { getStats } from '@/lib/getStats';

export const revalidate = false;

export const metadata: Metadata = {
  title: 'Cyclethon 3 (2024) | Cyclethon Tracker',
};

const edition = getEdition(2024)!;

export default async function HomePage2024() {
  const stats = await getStats(getArchivedDonationsStatsUrl(edition.eventKey));

  return (
    <PageContainer>
      <LegacyEditionOverview content={EDITION_CONTENT[2024]} edition={edition} stats={stats} />
    </PageContainer>
  );
}
