// Base URL for the Cloudflare R2 public bucket serving donation data
const R2_BASE_URL = process.env.NEXT_PUBLIC_R2_BASE_URL;

// Filename of the donations JSON file hosted on R2
export const DONATIONS_FILE = 'donations-latest-100.json';
export const DONATIONS_FULL_FILE = 'donations-full.json';
export const DONATIONS_STATS_FILE = 'donations-stats.json';

// eventKey-prefixed R2 paths for an archived edition's frozen data snapshot,
// written by the cdawgva-cyclethon pipeline's archive-event.ts into the
// shared `cdawgva` bucket. See docs/adr/0001-year-scoped-editions.md.
export function getArchivedDonationsUrl(eventKey: string): string {
  return `${R2_BASE_URL}/${eventKey}/${DONATIONS_FILE}`;
}

export function getArchivedDonationsFullUrl(eventKey: string): string {
  return `${R2_BASE_URL}/${eventKey}/${DONATIONS_FULL_FILE}`;
}

export function getArchivedDonationsStatsUrl(eventKey: string): string {
  return `${R2_BASE_URL}/${eventKey}/${DONATIONS_STATS_FILE}`;
}

// Per-day snapshot, e.g. `cyclethon-5/donations-2026-04-05.json`.
export function getArchivedDonationsDayUrl(eventKey: string, dateStr: string): string {
  return `${R2_BASE_URL}/${eventKey}/donations-${dateStr}.json`;
}

// Twitch deletes past broadcasts after a while, and every Cyclethon 5 VOD link
// has expired (checked 2026-12-25). While this is false the day pages show a
// disabled "Watch on Twitch" button with a tooltip instead of a dead link. The
// YouTube VODs on the CDawgVODs channel are the permanent copies. Revisit per
// edition when a live edition's VODs are still available.
export const TWITCH_VODS_AVAILABLE = false;

// Client-side polling interval in milliseconds
export const DONATION_REFETCH_INTERVAL = 300_000;

// Appearance mode options
export const APPEARANCE_MODES = ['Light', 'Dark', 'System'] as const;
export type AppearanceMode = (typeof APPEARANCE_MODES)[number];
export const APPEARANCE_MODE_DEFAULT: AppearanceMode = 'System';

// Timezone options
export const TIMEZONE_MODES = ['JST', 'UTC', 'Local'] as const;
export type TimezoneMode = (typeof TIMEZONE_MODES)[number];
export const TIMEZONE_MODE_DEFAULT: TimezoneMode = 'JST';

// Locale options
export const LOCALE_MODES = ['EN', 'JA', 'System'] as const;
export type LocaleMode = (typeof LOCALE_MODES)[number];
export const LOCALE_MODE_DEFAULT: LocaleMode = 'System';

export const LOCALE_LABELS: Record<LocaleMode, string> = {
  EN: 'English',
  JA: '日本語',
  System: 'System',
};

export const APPEARANCE_TRANSLATION_KEYS: Record<AppearanceMode, string> = {
  Dark: 'appearanceDark',
  Light: 'appearanceLight',
  System: 'appearanceSystem',
};

export const TIMEZONE_TRANSLATION_KEYS: Record<TimezoneMode, string> = {
  JST: 'timezoneJST',
  Local: 'timezoneLocal',
  UTC: 'timezoneUTC',
};

// External links
export const MAIN_DONATION_URL = 'https://tiltify.com/@cdawgva/cyclethon-5';

// Top donors leaderboard display limits
export const TOP_DONORS_CARDS = 3;
export const TOP_DONORS_TABLE_END = 20;

// Donation search
export const SEARCH_PAGE_SIZES = [10, 30, 60, 100] as const;
export const SEARCH_PAGE_SIZE_DEFAULT = 30;
export const LARGE_DONATION_CENT = 50_000; // $500

// Activity chart bar counts per breakpoint
export const ACTIVITY_CHART_BARS_MOBILE = 30;
export const ACTIVITY_CHART_BARS_DESKTOP = 60;

// localStorage keys
export const STORAGE_KEYS = {
  LOCALE: 'locale',
  TIMEZONE: 'timezone',
} as const;
export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
