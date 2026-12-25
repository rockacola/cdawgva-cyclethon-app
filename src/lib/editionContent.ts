// Non-donation content for the finished editions (2022-2025, plus 2026's recap
// video), kept separate from editions.ts since this is narrative and media
// content gathered by hand, not registry bookkeeping. Every field is optional,
// and a page leaves out anything an edition has no content for.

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
  // Total distance in km. Left out until a figure is confirmed, and the stats
  // row simply has no distance cell.
  distanceKm?: number;
  highlights?: Highlight[];
  newsLinks?: NewsLink[];
  photos?: string[];
  // The ConnorDawg channel recap video.
  recapVideoUrl?: string;
  // Google My Maps embed URL for the whole trip (one map per edition).
  mapEmbedUrl?: string;
  // The route as shown in the masthead, for example "Hokkaido → Tokyo", and its
  // Japanese form. Hidden while unknown.
  route?: string;
  routeJa?: string;
}

// Routes are region level and come from the titles of the VOD videos on YouTube
// (2022 and 2023 stay in one region, 2025 says Hokkaido to Tokyo). 2024's titles
// do not name the start, so it has no route yet. The 2024 map was supplied by
// the operator. Video and playlist links come from the operator's notes and were each
// checked to be public on 2026-12-25. Event dates: 2024 and 2025 starts were
// given by the operator and 2022 and 2023 were derived by matching each
// edition's daily donation totals on R2 against the notes sheet (2026-12-25).
// All four spans match the registry's day counts, see editionContent.test.ts.
export const EDITION_CONTENT: Record<number, LegacyEditionContent> = {
  // 2026 is not a legacy page, only its recap video lives here.
  2026: {
    recapVideoUrl: 'https://www.youtube.com/watch?v=7bp5em_zYqY',
  },
  2022: {
    route: 'Hokkaido',
    routeJa: '北海道',
    dates: { end: '2022-09-05', start: '2022-08-29' },
    recapVideoUrl: 'https://www.youtube.com/watch?v=omcbPZL3ur4',
  },
  2023: {
    route: 'Kyushu',
    routeJa: '九州',
    dates: { end: '2023-03-26', start: '2023-03-18' },
    recapVideoUrl: 'https://www.youtube.com/watch?v=ZQLmkk2vYQs',
    abroadInJapanVideoUrl: 'https://www.youtube.com/watch?v=cPrDYzUSNV4',
  },
  2024: {
    mapEmbedUrl:
      'https://www.google.com/maps/d/embed?mid=1mpRjrWfQ08CMaxfdjmyPFRYA0Zg_Gk4&ll=35.5962240317825%2C134.99441424706208&z=7',
    dates: { end: '2024-04-14', start: '2024-04-01' },
    recapVideoUrl: 'https://www.youtube.com/watch?v=XTIYpx5zfOI',
    abroadInJapanVideoUrl: 'https://www.youtube.com/watch?v=zTHXWPeJnNA',
  },
  2025: {
    route: 'Hokkaido → Tokyo',
    routeJa: '北海道 → 東京',
    dates: { end: '2025-04-27', start: '2025-04-13' },
    recapVideoUrl: 'https://www.youtube.com/watch?v=9hXb4UsfpFA',
  },
};
