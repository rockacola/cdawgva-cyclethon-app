import { hasJapanese } from './text.ts';
import { finding } from './types.ts';
import type { Finding } from './types.ts';

// Structural subset of DayEntry (src/lib/journey.ts) so this file takes plain
// data and needs no value imports from the app.
export interface AuditDay {
  dayKey: string;
  destination: string;
  destinationJa?: string;
  distanceKm?: number;
  guests?: { name: string; nameJa?: string }[];
  mapEmbedUrl?: string;
  mapLocations?: { id: string; title: string; titleJa?: string }[];
  startPoint?: string;
  startPointJa?: string;
  donationWars?: { title: string; titleJa?: string }[];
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

  for (const day of days) {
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
  }

  return findings;
}
