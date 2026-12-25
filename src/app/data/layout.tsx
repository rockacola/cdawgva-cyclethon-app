import type { Metadata } from 'next';

import styles from './data.module.css';

// Shared shell for the /data pages: noindex, plain nav, no edition chrome.
// Readable plain CSS scoped to this tree, not the app theme.
// See docs/adr/0002-data-audit-and-data-pages.md.
export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: 'Data | Cyclethon Tracker',
};

export default function DataLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.root}>
      <nav>
        <a href="/data">Content</a> | <a href="/data/health">Health</a>
      </nav>
      {children}
    </div>
  );
}
