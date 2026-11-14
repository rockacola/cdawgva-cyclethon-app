// One entry per Cyclethon. Bookkeeping for which years exist, which are
// live, and which presentation each uses, see
// .ai/tasks/active/year-scoped-editions.md for the architecture this
// supports.
//
// `structure` and `theme` are independent axes (split from a single
// `templateTier` per .ai/tasks/active/historical-editions-and-site-pages.md):
// structure is the page shape (legacy 1-pager/journal vs. the full live-era
// tree), theme is the visual skin. 2022-2025 share both; 2026 keeps its own
// theme even once (if ever) it moves to the legacy structure, so a future
// theme change for one doesn't retroactively reskin the other.
export type Structure = 'full-2026' | 'legacy-stats';
export type Theme = 'cyclethon-5' | 'legacy';

export interface Edition {
  dayCount: number;
  editionNumber: number;
  // Canonical per-event key in the shared `cdawgva` R2 bucket, matching
  // cdawgva-cyclethon's scripts/lib/campaign.ts. Join key between an edition
  // and its archived data, parallel to tiltifyUrl.
  eventKey: string;
  isLive: boolean;
  structure: Structure;
  theme: Theme;
  // Unconfirmed for past editions; only set where verified (see MAIN_DONATION_URL).
  tiltifyUrl?: string;
  year: number;
}

export const EDITIONS: Edition[] = [
  {
    dayCount: 8,
    editionNumber: 1,
    eventKey: 'cyclethon-1',
    isLive: false,
    structure: 'legacy-stats',
    theme: 'legacy',
    year: 2022,
  },
  {
    dayCount: 9,
    editionNumber: 2,
    eventKey: 'cyclethon-2',
    isLive: false,
    structure: 'legacy-stats',
    theme: 'legacy',
    year: 2023,
  },
  {
    dayCount: 14,
    editionNumber: 3,
    eventKey: 'cyclethon-3',
    isLive: false,
    structure: 'legacy-stats',
    theme: 'legacy',
    year: 2024,
  },
  {
    dayCount: 15,
    editionNumber: 4,
    eventKey: 'cyclethon-4',
    isLive: false,
    structure: 'legacy-stats',
    theme: 'legacy',
    year: 2025,
  },
  {
    dayCount: 15,
    editionNumber: 5,
    eventKey: 'cyclethon-5',
    isLive: false,
    structure: 'full-2026',
    theme: 'cyclethon-5',
    tiltifyUrl: 'https://tiltify.com/@cdawgva/cyclethon-5',
    year: 2026,
  },
];

export const CURRENT_EDITION: Edition =
  EDITIONS.find((edition) => edition.isLive) ?? EDITIONS[EDITIONS.length - 1];

export function getEdition(year: number): Edition | undefined {
  return EDITIONS.find((edition) => edition.year === year);
}
