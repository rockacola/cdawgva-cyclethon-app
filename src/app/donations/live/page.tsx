import { redirect } from 'next/navigation';

import { CURRENT_EDITION } from '@/lib/editions';

// The live feed page was removed, see src/app/2026/donations/live/page.tsx.
export default function DonationsLivePage() {
  redirect(`/${CURRENT_EDITION.year}/donations/search`);
}
