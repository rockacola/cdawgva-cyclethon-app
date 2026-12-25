import { EditionSubNav } from '@/components/EditionSubNav';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { EditionProvider } from '@/providers/EditionProvider';

// The global header, this edition's second-tier nav (EditionSubNav, links point
// straight at /2026/... routes rather than through the unprefixed redirects),
// and the edition context. See
// docs/adr/0001-year-scoped-editions.md.
const YEAR = 2026;

export default function Layout2026({ children }: { children: React.ReactNode }) {
  return (
    <EditionProvider year={YEAR}>
      <Header />
      <EditionSubNav />
      {children}
      <Footer />
    </EditionProvider>
  );
}
