import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/SiteHeader';

// Chrome for the pages that belong to no single edition: the landing page and
// the two about pages. Edition pages get their own chrome from each year's
// layout. The (site) folder is a route group, so it adds nothing to the URL.
// See docs/adr/0001-year-scoped-editions.md (site-level pages addendum).
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
      <Footer siteLevel />
    </>
  );
}
