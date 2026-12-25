import type { Metadata } from 'next';

import { LegacyEditionOverview } from '@/components/LegacyEditionOverview';
import { PageContainer } from '@/components/PageContainer';
import { getArchivedDonationsStatsUrl, getArchivedDonationsUrl } from '@/lib/constants';
import { EDITION_CONTENT } from '@/lib/editionContent';
import { getEdition } from '@/lib/editions';
import { getDonations } from '@/lib/getDonations';
import { getStats } from '@/lib/getStats';

export const revalidate = false;

export const metadata: Metadata = {
  title: 'Cyclethon 1 (2022) | Cyclethon Tracker',
};

const edition = getEdition(2022)!;

export default async function HomePage2022() {
  const [{ donations }, stats] = await Promise.all([
    getDonations(getArchivedDonationsUrl(edition.eventKey)),
    getStats(getArchivedDonationsStatsUrl(edition.eventKey)),
  ]);

  return (
    <PageContainer>
      <LegacyEditionOverview
        content={EDITION_CONTENT[2022]}
        donations={donations.slice(0, 50)}
        edition={edition}
        stats={stats}
      />
    </PageContainer>
  );
}
