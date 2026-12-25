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
// checked to be public on 2026-12-25. Event dates: 2024 and 2025 starts were
// given by the operator and 2022 and 2023 were derived by matching each
// edition's daily donation totals on R2 against the notes sheet (2026-12-25).
// All four spans match the registry's day counts, see editionContent.test.ts.
export const EDITION_CONTENT: Record<number, LegacyEditionContent> = {
  2022: {
    dates: { end: '2022-09-05', start: '2022-08-29' },
    recapVideoUrl: 'https://www.youtube.com/watch?v=omcbPZL3ur4',
    vodPlaylistUrl: 'https://www.youtube.com/playlist?list=PL35gSJd1lErQqs1URUQh7I5vplYGI4VmG',
  },
  2023: {
    dates: { end: '2023-03-26', start: '2023-03-18' },
    recapVideoUrl: 'https://www.youtube.com/watch?v=ZQLmkk2vYQs',
    abroadInJapanVideoUrl: 'https://www.youtube.com/watch?v=cPrDYzUSNV4',
    vodPlaylistUrl: 'https://www.youtube.com/playlist?list=PL35gSJd1lErStuHLyN1WRXZSCFF9lsB9i',
  },
  2024: {
    dates: { end: '2024-04-14', start: '2024-04-01' },
    recapVideoUrl: 'https://www.youtube.com/watch?v=XTIYpx5zfOI',
    abroadInJapanVideoUrl: 'https://www.youtube.com/watch?v=zTHXWPeJnNA',
    vodPlaylistUrl: 'https://www.youtube.com/playlist?list=PL35gSJd1lErRejtkRAysIYoJwH_3jStmd',
  },
  2025: {
    dates: { end: '2025-04-27', start: '2025-04-13' },
    recapVideoUrl: 'https://www.youtube.com/watch?v=9hXb4UsfpFA',
    vodPlaylistUrl: 'https://www.youtube.com/playlist?list=PL35gSJd1lErReh_YYh3JP8q47fvg-cRTI',
  },
};
