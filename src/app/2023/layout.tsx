import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { EditionProvider } from '@/providers/EditionProvider';

// This year's own chrome and edition context, matching src/app/2026/layout.tsx.
const YEAR = 2023;

export default function Layout2023({ children }: { children: React.ReactNode }) {
  return (
    <EditionProvider year={YEAR}>
      <Header />
      {children}
      <Footer />
    </EditionProvider>
  );
}
