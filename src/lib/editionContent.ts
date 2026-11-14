// Non-donation content for the legacy-stats 1-pagers (2022-2025), kept
// separate from editions.ts since this is narrative/media content gathered
// by hand, not registry bookkeeping. Every field is optional and starts
// empty, see .ai/tasks/active/historical-editions-and-site-pages.md Phase
// A's content inventory. Fill in as material is confirmed; LegacyEditionOverview
// omits any section whose field is missing rather than showing a placeholder.
export interface NewsLink {
  title: string;
  url: string;
}

export interface Highlight {
  day: number;
  text: string;
}

export interface LegacyEditionContent {
  highlights?: Highlight[];
  newsLinks?: NewsLink[];
  photos?: string[];
  recapVideoUrl?: string;
  routeMapImageSrc?: string;
}

export const EDITION_CONTENT: Record<number, LegacyEditionContent> = {
  2022: {},
  2023: {},
  2024: {},
  2025: {},
};
