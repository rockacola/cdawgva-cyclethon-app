import type { Metadata } from 'next';

import { DonationSearcher } from '@/components/DonationSearcher';

export const metadata: Metadata = {
  title: 'Search Donations | Cyclethon Tracker',
};

export default function DonationSearchPage2026() {
  return (
    <>
      <DonationSearcher />
    </>
  );
}
