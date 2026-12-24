// Shared shapes for the audit layer. No React, no browser APIs, no value
// imports from the rest of the app, so the audit stays unit-testable and
// reusable outside the /data pages. See docs/adr/0002-data-audit-and-data-pages.md.
export type Severity = 'error' | 'info' | 'warn';

export type Area = 'coverage' | 'journey' | 'registry' | 'stats' | 'translation';

export interface Finding {
  area: Area;
  message: string;
  severity: Severity;
  // Where the problem is: a message key, a day key, an edition year, etc.
  where: string;
}

export function finding(area: Area, severity: Severity, where: string, message: string): Finding {
  return { area, message, severity, where };
}

export function countBySeverity(findings: Finding[]): Record<Severity, number> {
  const counts: Record<Severity, number> = { error: 0, info: 0, warn: 0 };
  for (const f of findings) {
    counts[f.severity] += 1;
  }
  return counts;
}
