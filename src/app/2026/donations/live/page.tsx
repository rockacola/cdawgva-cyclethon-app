import { redirect } from 'next/navigation';

// The live feed page was removed after the event. Its components are kept for
// a future live page. Old links go to donation search.
export default function DonationsLivePage2026() {
  redirect('/2026/donations/search');
}
