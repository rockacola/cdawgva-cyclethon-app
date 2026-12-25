import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

import {
  getArchivedDonationsDayUrl,
  getArchivedDonationsFullUrl,
  getArchivedDonationsStatsUrl,
} from '@/lib/constants';
import { cyclethonHistory } from '@/lib/cyclethonHistory';
import { EDITION_CONTENT } from '@/lib/editionContent';
import { EDITIONS } from '@/lib/editions';
import { journeyData } from '@/lib/journey-data';
import type { DonationsStats } from '@/lib/types';
import en from '@/messages/en.json';
import ja from '@/messages/ja.json';

import { buildCoverage } from './coverage';
import type { CoverageR2, CoverageRow } from './coverage';
import { auditJourney } from './journey';
import { auditRegistry, auditStats } from './registry';
import { auditMessages } from './translation';
import { finding } from './types';
import type { Finding } from './types';

// Server-only: reads the filesystem and fetches R2. Never returns donation
// rows, donor names or comments (ADR 0002), only counts, dates and timestamps.

export interface SitemapRoute {
  file: string;
  redirects: boolean;
  route: string;
}

export interface EditionHealth {
  eventKey: string;
  generatedAt?: string;
  // Hours since the stats file was generated.
  generatedAgeHours?: number;
  lastDate?: string;
  rows?: number;
  totalCent?: number;
  totalCurrency?: string;
  year: number;
}

export interface AuditReport {
  coverage: CoverageRow[];
  findings: Finding[];
  generatedAt: string;
  health: EditionHealth[];
  sitemap: SitemapRoute[];
}

const APP_DIR = join(process.cwd(), 'src', 'app');

function walkPages(dir: string, segments: string[], out: SitemapRoute[]): void {
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      // Route groups and private folders do not appear in the URL.
      const hidden = name.startsWith('(') || name.startsWith('_');
      walkPages(full, hidden ? segments : [...segments, name], out);
    } else if (name === 'page.tsx') {
      const source = readFileSync(full, 'utf8');
      out.push({
        file: full.slice(process.cwd().length + 1),
        redirects: /\bredirect\(/.test(source),
        route: `/${segments.join('/')}`,
      });
    }
  }
}

export function collectSitemap(): SitemapRoute[] {
  const out: SitemapRoute[] = [];
  walkPages(APP_DIR, [], out);
  return out.sort((a, b) => a.route.localeCompare(b.route));
}

async function exists(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { cache: 'no-store', method: 'HEAD' });
    return res.ok;
  } catch {
    return false;
  }
}

async function fetchStats(url: string): Promise<{ error?: string; stats?: DonationsStats }> {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      return { error: `HTTP ${res.status}` };
    }
    return { stats: (await res.json()) as DonationsStats };
  } catch (err) {
    const cause =
      err instanceof Error && err.cause instanceof Error ? ` (${err.cause.message})` : '';
    return { error: `${err instanceof Error ? err.message : 'fetch failed'}${cause}` };
  }
}

export function journeyDayCounts(): Record<number, number> {
  const counts: Record<number, number> = {};
  const full2026 = EDITIONS.find((e) => e.structure === 'full-2026');
  if (full2026) {
    counts[full2026.year] = journeyData.length;
  }
  return counts;
}

// Checks over data compiled into the build. Synchronous, no network.
export function collectStaticFindings(): Finding[] {
  return [
    ...auditMessages(en, ja),
    ...auditJourney(journeyData),
    ...auditRegistry({
      editions: EDITIONS,
      journeyDayCountByYear: journeyDayCounts(),
      series: cyclethonHistory,
    }),
  ];
}

export async function collectAudit(): Promise<AuditReport> {
  const now = Date.now();
  const findings: Finding[] = collectStaticFindings();
  const journeyDayCountByYear = journeyDayCounts();

  const r2ByEventKey: Record<string, CoverageR2> = {};
  const health: EditionHealth[] = [];

  await Promise.all(
    EDITIONS.map(async (edition) => {
      const { error, stats } = await fetchStats(getArchivedDonationsStatsUrl(edition.eventKey));
      if (!stats) {
        findings.push(
          finding(
            'stats',
            'error',
            edition.eventKey,
            `donations-stats.json could not be fetched: ${error}`
          )
        );
        health.push({ eventKey: edition.eventKey, year: edition.year });
        return;
      }

      const dates = stats.stats.daily_totals.map((d) => d.date);
      findings.push(...auditStats(edition, { dailyTotalDates: dates }));

      const [hasLedger, snapshotFlags] = await Promise.all([
        exists(getArchivedDonationsFullUrl(edition.eventKey)),
        Promise.all(dates.map((d) => exists(getArchivedDonationsDayUrl(edition.eventKey, d)))),
      ]);
      r2ByEventKey[edition.eventKey] = {
        hasLedger,
        hasStats: true,
        snapshotDays: snapshotFlags.filter(Boolean).length,
        snapshotExpected: dates.length,
      };

      const last = stats.stats.daily_totals[stats.stats.daily_totals.length - 1];
      const currency = Object.keys(last?.cumulative_by_currency ?? {})[0];
      const generated = Date.parse(stats._meta.generated_at);
      health.push({
        eventKey: edition.eventKey,
        generatedAgeHours: Number.isNaN(generated) ? undefined : (now - generated) / 3_600_000,
        generatedAt: stats._meta.generated_at,
        lastDate: last?.date,
        rows: dates.length,
        totalCent: currency ? last.cumulative_by_currency[currency].amount_cent : undefined,
        totalCurrency: currency,
        year: edition.year,
      });
    })
  );

  health.sort((a, b) => a.year - b.year);

  return {
    coverage: buildCoverage({
      content: EDITION_CONTENT,
      editions: EDITIONS,
      journeyDayCountByYear,
      r2ByEventKey,
    }),
    findings,
    generatedAt: new Date(now).toISOString(),
    health,
    sitemap: collectSitemap(),
  };
}
