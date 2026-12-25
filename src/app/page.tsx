import { redirect } from 'next/navigation';

import { CURRENT_EDITION } from '@/lib/editions';

// There is no landing page: the site opens on the current edition, like the
// other unprefixed paths (/ja, /journey and so on). Today that is /2026.
export default function HomePage() {
  redirect(`/${CURRENT_EDITION.year}`);
}
