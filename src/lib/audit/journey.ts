import { hasJapanese } from './text.ts';
import { finding } from './types.ts';
import type { Finding } from './types.ts';

// Structural subset of DayEntry (src/lib/journey.ts) so this file takes plain
// data and needs no value imports from the app.
export interface AuditDay {
  amountRaised?: number;
  avgTempCelsius?: number;
  caloriesBurnt?: number;
  dayKey: string;
  destination: string;
  destinationJa?: string;
  distanceKm?: number;
  guests?: { name: string; nameJa?: string }[];
  mapEmbedUrl?: string;
  mapLocations?: { id: string; title: string; titleJa?: string }[];
  redditUrl?: string;
  startPoint?: string;
  startPointJa?: string;
  timeCycling?: number;
  twitchUrl?: string;
  windSpeedMs?: number;
  youtubeUrl?: string;
  donationWars?: { title: string; titleJa?: string }[];
}

// A wind speed above this, in metres per second, is about 72 km/h: a storm.
// The infographics give km/h, so a larger number is most likely a km/h value
// entered into the m/s field (the day page multiplies by 3.6).
export const MAX_PLAUSIBLE_WIND_MS = 20;

// Stat fields compared between consecutive days to spot a copied day. Three or
// more equal values in a row is not chance.
const STAT_FIELDS = [
  'amountRaised',
  'avgTempCelsius',
  'caloriesBurnt',
  'distanceKm',
  'timeCycling',
  'windSpeedMs',
] as const;
export const MIN_IDENTICAL_STAT_FIELDS = 3;

// A link field must point at the platform its name says. Catches a link pasted
// into the wrong column (for example a bingo card link in the Twitch field).
function hostOf(url: string): string | null {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
}

function checkPlatformLinks(findings: Finding[], day: AuditDay): void {
  const twitch = day.twitchUrl;
  if (twitch !== undefined) {
    const host = hostOf(twitch);
    const isVod =
      (host === 'twitch.tv' || host === 'www.twitch.tv') && /\/videos\/\d+/.test(twitch);
    if (!isVod) {
      findings.push(
        finding('journey', 'error', day.dayKey, `twitchUrl is not a Twitch VOD link (${twitch})`)
      );
    }
  }
  const youtube = day.youtubeUrl;
  if (youtube !== undefined) {
    const host = hostOf(youtube) ?? '';
    if (!(host === 'youtu.be' || host === 'youtube.com' || host.endsWith('.youtube.com'))) {
      findings.push(
        finding('journey', 'error', day.dayKey, `youtubeUrl is not a YouTube link (${youtube})`)
      );
    }
  }
  const reddit = day.redditUrl;
  if (reddit !== undefined) {
    const host = hostOf(reddit) ?? '';
    if (!(host === 'reddit.com' || host.endsWith('.reddit.com'))) {
      findings.push(
        finding('journey', 'error', day.dayKey, `redditUrl is not a Reddit link (${reddit})`)
      );
    }
  }
}

function checkJa(
  findings: Finding[],
  where: string,
  label: string,
  en: string | undefined,
  ja: string | undefined
): void {
  if (!en) {
    return;
  }
  if (ja === undefined || ja.trim() === '') {
    findings.push(finding('journey', 'warn', where, `${label}: missing JA`));
    return;
  }
  if (ja === en) {
    findings.push(finding('journey', 'warn', where, `${label}: JA identical to EN`));
    return;
  }
  if (!hasJapanese(ja)) {
    findings.push(finding('journey', 'warn', where, `${label}: JA has no Japanese characters`));
  }
}

export function auditJourney(days: AuditDay[]): Finding[] {
  const findings: Finding[] = [];
  const seenDayKeys = new Set<string>();
  const seenLocationIds = new Set<string>();

  days.forEach((day, index) => {
    const where = day.dayKey;
    if (seenDayKeys.has(day.dayKey)) {
      findings.push(finding('journey', 'error', where, 'duplicate dayKey'));
    }
    seenDayKeys.add(day.dayKey);

    checkJa(findings, where, 'destination', day.destination, day.destinationJa);
    checkJa(findings, where, 'startPoint', day.startPoint, day.startPointJa);

    if (!day.mapEmbedUrl) {
      findings.push(finding('journey', 'info', where, 'no mapEmbedUrl'));
    }
    if (day.distanceKm === undefined) {
      findings.push(
        finding('journey', 'info', where, 'no distanceKm (day not completed, or not entered)')
      );
    }

    for (const loc of day.mapLocations ?? []) {
      const locWhere = `${where} / ${loc.id}`;
      if (seenLocationIds.has(loc.id)) {
        findings.push(finding('journey', 'error', locWhere, 'duplicate map location id'));
      }
      seenLocationIds.add(loc.id);
      checkJa(findings, locWhere, `location "${loc.title}"`, loc.title, loc.titleJa);
    }
    for (const guest of day.guests ?? []) {
      checkJa(findings, `${where} / guest`, `guest "${guest.name}"`, guest.name, guest.nameJa);
    }
    for (const war of day.donationWars ?? []) {
      checkJa(findings, `${where} / donation war`, `war "${war.title}"`, war.title, war.titleJa);
    }

    checkPlatformLinks(findings, day);

    if (day.windSpeedMs !== undefined && day.windSpeedMs > MAX_PLAUSIBLE_WIND_MS) {
      findings.push(
        finding(
          'journey',
          'warn',
          where,
          `wind speed ${day.windSpeedMs} m/s is ${(day.windSpeedMs * 3.6).toFixed(1)} km/h, likely a km/h value stored as m/s`
        )
      );
    }

    const previous = days[index - 1];
    if (previous) {
      const same = STAT_FIELDS.filter(
        (field) => day[field] !== undefined && day[field] === previous[field]
      );
      if (same.length >= MIN_IDENTICAL_STAT_FIELDS) {
        findings.push(
          finding(
            'journey',
            'warn',
            where,
            `${same.length} stat fields identical to ${previous.dayKey} (${same.join(', ')}), likely copied`
          )
        );
      }
    }
  });

  return findings;
}
