// Non-donation content for the legacy-stats pages (2022-2025), kept separate
// from editions.ts since this is narrative/media content gathered by hand, not
// registry bookkeeping. Every field is optional. LegacyEditionOverview shows a
// placeholder for any missing section while SHOW_PLACEHOLDERS is true, and
// omits it otherwise.

// One switch for every placeholder on the legacy pages (event dates and the
// route, news, highlights and photos sections). Set to false before launch to
// hide anything that has no content yet.
export const SHOW_PLACEHOLDERS = true;

export interface NewsLink {
  title: string;
  url: string;
}

export interface Highlight {
  day: number;
  text: string;
}

export interface LegacyEditionContent {
  // The same recap made by Abroad in Japan, for editions where one exists.
  abroadInJapanVideoUrl?: string;
  // First and last event day, as YYYY-MM-DD. Only set once confirmed.
  dates?: { end: string; start: string };
  highlights?: Highlight[];
  newsLinks?: NewsLink[];
  photos?: string[];
  // The ConnorDawg channel recap video.
  recapVideoUrl?: string;
  routeMapImageSrc?: string;
  // YouTube playlist of the full stream VODs.
  vodPlaylistUrl?: string;
}

// Video and playlist links come from the operator's notes and were each
// checked to be public on 2026-12-25.
export const EDITION_CONTENT: Record<number, LegacyEditionContent> = {
  2022: {
    recapVideoUrl: 'https://www.youtube.com/watch?v=omcbPZL3ur4',
    vodPlaylistUrl: 'https://www.youtube.com/playlist?list=PL35gSJd1lErQqs1URUQh7I5vplYGI4VmG',
  },
  2023: {
    recapVideoUrl: 'https://www.youtube.com/watch?v=ZQLmkk2vYQs',
    abroadInJapanVideoUrl: 'https://www.youtube.com/watch?v=cPrDYzUSNV4',
    vodPlaylistUrl: 'https://www.youtube.com/playlist?list=PL35gSJd1lErStuHLyN1WRXZSCFF9lsB9i',
  },
  2024: {
    recapVideoUrl: 'https://www.youtube.com/watch?v=XTIYpx5zfOI',
    abroadInJapanVideoUrl: 'https://www.youtube.com/watch?v=zTHXWPeJnNA',
    vodPlaylistUrl: 'https://www.youtube.com/playlist?list=PL35gSJd1lErRejtkRAysIYoJwH_3jStmd',
  },
  2025: {
    recapVideoUrl: 'https://www.youtube.com/watch?v=9hXb4UsfpFA',
    vodPlaylistUrl: 'https://www.youtube.com/playlist?list=PL35gSJd1lErReh_YYh3JP8q47fvg-cRTI',
  },
};
