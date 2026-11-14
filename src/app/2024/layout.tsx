import { ArchivedEditionBanner } from '@/components/ArchivedEditionBanner';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { getEdition } from '@/lib/editions';
import { EditionProvider } from '@/providers/EditionProvider';

// This year's own chrome and edition context, matching src/app/2026/layout.tsx.
const YEAR = 2024;

export default function Layout2024({ children }: { children: React.ReactNode }) {
  return (
    <EditionProvider year={YEAR}>
      <Header />
      <ArchivedEditionBanner edition={getEdition(YEAR)!} />
      {children}
      <Footer />
    </EditionProvider>
  );
}
