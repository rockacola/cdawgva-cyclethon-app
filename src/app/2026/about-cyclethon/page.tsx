import { redirect } from 'next/navigation';

// The about pages are site-level now, so old /2026/about-cyclethon links keep working.
export default function AboutCyclethonPage2026() {
  redirect('/about-cyclethon');
}
