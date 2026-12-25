import { redirect } from 'next/navigation';

// The about pages are site-level now, so old /2026/about links keep working.
export default function AboutPage2026() {
  redirect('/about-site');
}
