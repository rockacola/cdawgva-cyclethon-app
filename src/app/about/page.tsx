import { redirect } from 'next/navigation';

// Renamed to /about-site, so old /about links keep working.
export default function AboutPage() {
  redirect('/about-site');
}
