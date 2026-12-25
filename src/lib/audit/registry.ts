import { finding } from './types.ts';
import type { Finding } from './types.ts';

export interface AuditEdition {
  dayCount: number;
  eventKey: string;
  year: number;
}

export interface AuditSeries {
  dailyTotals: (number | null)[];
  year: number;
}

// The shape of donations-stats.json that the audit needs (see
// docs/donations-stats-schema.md). Only dates are read, never donation rows.
export interface AuditStats {
  dailyTotalDates: string[];
}

export interface RegistryInput {
  editions: AuditEdition[];
  // Number of journey entries per edition year (only years with journey data).
  journeyDayCountByYear: Record<number, number>;
  series: AuditSeries[];
}

export function auditRegistry(input: RegistryInput): Finding[] {
  const findings: Finding[] = [];
  const years = new Set<number>();
  const eventKeys = new Set<string>();

  for (const edition of input.editions) {
    const where = String(edition.year);
    if (years.has(edition.year)) {
      findings.push(finding('registry', 'error', where, 'duplicate edition year'));
    }
    years.add(edition.year);
    if (eventKeys.has(edition.eventKey)) {
      findings.push(finding('registry', 'error', where, `duplicate eventKey ${edition.eventKey}`));
    }
    eventKeys.add(edition.eventKey);

    const journeyDays = input.journeyDayCountByYear[edition.year];
    if (journeyDays !== undefined && journeyDays !== edition.dayCount) {
      findings.push(
        finding(
          'registry',
          'error',
          where,
          `dayCount is ${edition.dayCount} but there are ${journeyDays} journey entries`
        )
      );
    }

    const series = input.series.find((s) => s.year === edition.year);
    if (!series) {
      findings.push(
        finding('registry', 'warn', where, 'no cyclethonHistory series for this edition')
      );
    } else {
      // Series are padded with null up to a shared length, so compare the
      // last day that has a value, not the array length.
      const filled = series.dailyTotals.reduce<number>((n, v, i) => (v === null ? n : i + 1), 0);
      if (filled !== edition.dayCount) {
        findings.push(
          finding(
            'registry',
            'error',
            where,
            `dayCount is ${edition.dayCount} but cyclethonHistory has values for ${filled} days`
          )
        );
      }
    }
  }

  for (const series of input.series) {
    if (!years.has(series.year)) {
      findings.push(
        finding('registry', 'warn', String(series.year), 'cyclethonHistory series has no edition')
      );
    }
  }

  return findings;
}

const DAY_MS = 86_400_000;

function dayNumber(date: string): number {
  return Math.floor(Date.parse(`${date}T00:00:00Z`) / DAY_MS);
}

// Check one edition's R2 stats. `daily_totals` has one row per day that had
// donations, which runs past the event itself (donations keep arriving for
// months), so the row count is not compared with `dayCount` and gaps between
// dates are normal. Only structural problems are reported, plus one info line
// with the span so a human can sanity-check it.
export function auditStats(edition: AuditEdition, stats: AuditStats): Finding[] {
  const findings: Finding[] = [];
  const where = `${edition.year} (${edition.eventKey})`;
  const dates = stats.dailyTotalDates;

  if (dates.length === 0) {
    return [finding('stats', 'error', where, 'daily_totals is empty')];
  }
  if (dates.some((d) => Number.isNaN(dayNumber(d)))) {
    return [finding('stats', 'error', where, 'daily_totals has an unparseable date')];
  }

  for (let i = 1; i < dates.length; i++) {
    const step = dayNumber(dates[i]) - dayNumber(dates[i - 1]);
    if (step === 0) {
      findings.push(finding('stats', 'error', where, `duplicate date ${dates[i]}`));
    } else if (step < 0) {
      findings.push(finding('stats', 'error', where, `dates out of order at ${dates[i]}`));
    }
  }

  findings.push(
    finding(
      'stats',
      'info',
      where,
      `${dates.length} days with donations, ${dates[0]} to ${dates[dates.length - 1]} (event is ${edition.dayCount} days)`
    )
  );

  return findings;
}
