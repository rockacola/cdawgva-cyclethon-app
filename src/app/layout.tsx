import './globals.css';

import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import { Inter, Inter_Tight, Noto_Sans_JP } from 'next/font/google';

import { BackToTop } from '@/components/BackToTop';
import { AppearanceProvider } from '@/providers/AppearanceProvider';
import { ChakraProvider } from '@/providers/ChakraProvider';
import { LocaleProvider } from '@/providers/LocaleProvider';
import { TimezoneProvider } from '@/providers/TimezoneProvider';

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['500', '600'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600'],
});

// Large, so it is not preloaded: the browser fetches only the slices a page uses
const notoSansJp = Noto_Sans_JP({
  preload: false,
  variable: '--font-jp',
  weight: ['400', '500', '700'],
});

export const metadata: Metadata = {
  description: 'Fan-made donation tracker for the CDawgVA Cyclethons',
  icons: {
    icon: '/favicon.png',
  },
  themeColor: [
    { color: '#ffffff', media: '(prefers-color-scheme: light)' },
    { color: '#121110', media: '(prefers-color-scheme: dark)' },
  ],
  title: 'Cyclethon Tracker',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      className={`${interTight.variable} ${inter.variable} ${notoSansJp.variable}`}
      lang="en"
      suppressHydrationWarning
    >
      <body>
        <ChakraProvider>
          <AppearanceProvider>
            <LocaleProvider>
              <TimezoneProvider>
                {children}
                <BackToTop />
                <Analytics />
              </TimezoneProvider>
            </LocaleProvider>
          </AppearanceProvider>
        </ChakraProvider>
      </body>
    </html>
  );
}
