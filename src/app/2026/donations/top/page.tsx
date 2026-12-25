import type { Metadata } from 'next';

import { TopDonors } from '@/components/TopDonors';

export const metadata: Metadata = {
  title: 'Top Donors | Cyclethon Tracker',
};

export default function TopDonorsPage2026() {
  return (
    <>
      <TopDonors />
    </>
  );
}
