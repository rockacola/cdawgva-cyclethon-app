// The coverage matrix: editions by content slot. Derived from data, never
// hand-maintained, so it stays the source of truth for "what is missing".
export type SlotStatus = 'missing' | 'na' | 'partial' | 'present' | 'unknown';

export const SLOTS = [
  'stats',
  'ledger',
  'snapshots',
  'recapVideo',
  'routeMap',
  'news',
  'highlights',
  'photos',
  'journey',
] as const;

export type Slot = (typeof SLOTS)[number];

export interface SlotCell {
  // Present items, and how many are expected, where the slot is countable.
  count?: number;
  expected?: number;
  status: SlotStatus;
}

export interface CoverageRow {
  cells: Record<Slot, SlotCell>;
  year: number;
}

export interface CoverageEdition {
  dayCount: number;
  eventKey: string;
  year: number;
}

// Mirrors LegacyEditionContent (src/lib/editionContent.ts).
export interface CoverageContent {
  highlights?: unknown[];
  newsLinks?: unknown[];
  photos?: unknown[];
  recapVideoUrl?: string;
  routeMapImageSrc?: string;
}

// What is known to exist on R2 for one event. Omit an event to mean "not
// checked", which yields `unknown` rather than `missing`.
export interface CoverageR2 {
  hasLedger: boolean;
  hasStats: boolean;
  // Omit when per-day files were not checked.
  snapshotDays?: number;
  // Days that should have a file (days with donations). Defaults to dayCount.
  snapshotExpected?: number;
}

export interface CoverageInput {
  // Only years with an entry here have narrative slots; others are `na`.
  content: Record<number, CoverageContent>;
  editions: CoverageEdition[];
  journeyDayCountByYear: Record<number, number>;
  r2ByEventKey: Record<string, CoverageR2>;
}

function flag(present: boolean): SlotCell {
  return { status: present ? 'present' : 'missing' };
}

function counted(count: number, expected: number): SlotCell {
  const status: SlotStatus = count === 0 ? 'missing' : count >= expected ? 'present' : 'partial';
  return { count, expected, status };
}

function listCell(items: unknown[] | undefined): SlotCell {
  const count = items?.length ?? 0;
  return { count, status: count > 0 ? 'present' : 'missing' };
}

export function buildCoverage(input: CoverageInput): CoverageRow[] {
  return input.editions.map((edition) => {
    const r2 = input.r2ByEventKey[edition.eventKey];
    const content = input.content[edition.year];
    const na: SlotCell = { status: 'na' };
    const unknown: SlotCell = { status: 'unknown' };

    const journeyCount = input.journeyDayCountByYear[edition.year] ?? 0;

    const cells: Record<Slot, SlotCell> = {
      highlights: content
        ? content.highlights && content.highlights.length > 0
          ? counted(content.highlights.length, edition.dayCount)
          : { count: 0, expected: edition.dayCount, status: 'missing' }
        : na,
      journey: counted(journeyCount, edition.dayCount),
      ledger: r2 ? flag(r2.hasLedger) : unknown,
      news: content ? listCell(content.newsLinks) : na,
      photos: content ? listCell(content.photos) : na,
      recapVideo: content ? flag(Boolean(content.recapVideoUrl)) : na,
      routeMap: content ? flag(Boolean(content.routeMapImageSrc)) : na,
      snapshots:
        r2 && r2.snapshotDays !== undefined
          ? counted(r2.snapshotDays, r2.snapshotExpected ?? edition.dayCount)
          : unknown,
      stats: r2 ? flag(r2.hasStats) : unknown,
    };

    return { cells, year: edition.year };
  });
}

// Slots that are definitely missing (not `na`, not `unknown`). The loud part:
// callers can fail a check on a non-empty result.
export function missingSlots(rows: CoverageRow[]): { slot: Slot; year: number }[] {
  const out: { slot: Slot; year: number }[] = [];
  for (const row of rows) {
    for (const slot of SLOTS) {
      if (row.cells[slot].status === 'missing') {
        out.push({ slot, year: row.year });
      }
    }
  }
  return out;
}
