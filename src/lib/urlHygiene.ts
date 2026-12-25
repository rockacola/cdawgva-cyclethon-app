// Rules for URLs written into the app's source, so every link is clean and uses
// one format per kind of site. Pure, so a test can run it over all the source.
// `urlProblems` returns what is wrong with a URL, or an empty list.

// Sites in the data that could not be confirmed to serve https (checked
// 2026-12-25). Each stays on http until the operator or the site says otherwise.
export const HTTP_ALLOWED_HOSTS = new Set([
  'kanazawa-kirari.com',
  'www.nebuta.jp',
  'www.selion-akita.com',
  'www.thr.mlit.go.jp',
]);

// Parameters that track a visitor or only change how a page is shown.
const TRACKING_PARAMS = new Set([
  'feature',
  'fbclid',
  'gclid',
  'hl',
  'igshid',
  'pp',
  'ref',
  'ref_src',
  'si',
]);

const MY_MAPS_PATH = /^\/maps\/d\/(viewer|embed)$/;

export function urlProblems(raw: string): string[] {
  const problems: string[] = [];
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return ['not a valid URL'];
  }
  const host = url.hostname;

  if (url.protocol !== 'https:' && !HTTP_ALLOWED_HOSTS.has(host)) {
    problems.push('use https');
  }
  for (const key of url.searchParams.keys()) {
    if (TRACKING_PARAMS.has(key) || key.startsWith('utm_')) {
      problems.push(`remove the "${key}" parameter`);
    }
  }

  if (host === 'youtu.be') {
    problems.push('use https://www.youtube.com/watch?v=ID, not a youtu.be link');
  }
  if (host === 'youtube.com' || host === 'm.youtube.com') {
    problems.push('use www.youtube.com');
  }
  if (host === 'www.youtube.com' && url.pathname === '/watch') {
    const extra = [...url.searchParams.keys()].filter((k) => k !== 'v');
    if (extra.length > 0) {
      problems.push('a YouTube watch link should only have the v parameter');
    }
  }
  if (host.endsWith('twitch.tv') && url.pathname.startsWith('/videos/')) {
    if (
      host !== 'www.twitch.tv' ||
      !/^\/videos\/\d+$/.test(url.pathname) ||
      url.search ||
      url.hash
    ) {
      problems.push(
        'a Twitch VOD link should be https://www.twitch.tv/videos/ID with nothing after it'
      );
    }
  }
  if (host === 'reddit.com' || host === 'www.reddit.com') {
    problems.push('use old.reddit.com, the host the other Reddit links use');
  }
  if (host === 'instagram.com') {
    problems.push('use www.instagram.com');
  }
  if (host === 'www.instagram.com' && (url.search || !url.pathname.endsWith('/'))) {
    problems.push('an Instagram link should end in a slash with no query');
  }
  if (
    /^(www\.)?google\.com?\.\w+$|^(www\.)?google\.[a-z]{2}$/.test(host) &&
    url.pathname.startsWith('/maps')
  ) {
    problems.push('use www.google.com for Google Maps links');
  }
  if (host === 'www.google.com' && url.pathname.startsWith('/maps/d/')) {
    if (!MY_MAPS_PATH.test(url.pathname)) {
      problems.push(
        'a Google My Maps link should be /maps/d/viewer or /maps/d/embed, not an edit or /u/N link'
      );
    } else {
      const keys = [...url.searchParams.keys()];
      const allowed = [['mid'], ['mid', 'll', 'z']];
      const ok = allowed.some((a) => a.length === keys.length && a.every((k, i) => k === keys[i]));
      if (!ok || !/^[\w-]+$/.test(url.searchParams.get('mid') ?? '')) {
        problems.push(
          'a Google My Maps link should be ?mid=ID, optionally followed by &ll=...&z=...'
        );
      }
    }
  }
  return problems;
}
