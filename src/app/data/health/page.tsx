import type { Metadata } from 'next';

import { collectAudit } from '@/lib/audit/collect';
import { SLOTS } from '@/lib/audit/coverage';
import type { SlotCell } from '@/lib/audit/coverage';
import { countBySeverity } from '@/lib/audit/types';
import type { Area, Finding } from '@/lib/audit/types';

import styles from '../data.module.css';

// Health view: coverage, R2 freshness, findings, sitemap. Deliberately
// unstyled, aggregates only. See docs/adr/0002-data-audit-and-data-pages.md.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Data health | Cyclethon Tracker',
};

const AREAS: Area[] = ['translation', 'journey', 'registry', 'stats', 'coverage'];

function cellText(cell: SlotCell): string {
  if (cell.count !== undefined && cell.expected !== undefined) {
    return `${cell.status} ${cell.count}/${cell.expected}`;
  }
  if (cell.count !== undefined) {
    return `${cell.status} ${cell.count}`;
  }
  return cell.status;
}

function FindingsTable({ findings }: { findings: Finding[] }) {
  if (findings.length === 0) {
    return <p>No findings.</p>;
  }
  return (
    <table>
      <thead>
        <tr>
          <th>Severity</th>
          <th>Where</th>
          <th>Message</th>
        </tr>
      </thead>
      <tbody>
        {findings.map((f, i) => (
          <tr key={`${f.where}-${i}`}>
            <td>
              <span className={`${styles.flag} ${styles[f.severity]}`}>{f.severity}</span>
            </td>
            <td>{f.where}</td>
            <td>{f.message}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default async function DataPage() {
  const report = await collectAudit();
  const counts = countBySeverity(report.findings);

  return (
    <main>
      <h1>Data health</h1>
      <p>
        Generated {report.generatedAt}. Journey data and messages are compiled into this build. R2
        data is fetched per request. Aggregates only, no donation rows.
      </p>
      <p>
        Findings: {counts.error} errors, {counts.warn} warnings, {counts.info} info.
      </p>
      <ul>
        <li>
          <a href="#coverage">Coverage</a>
        </li>
        <li>
          <a href="#health">R2 health</a>
        </li>
        {AREAS.map((area) => (
          <li key={area}>
            <a href={`#${area}`}>Findings: {area}</a>
          </li>
        ))}
        <li>
          <a href="#sitemap">Sitemap</a>
        </li>
      </ul>

      <h2 id="coverage">Coverage</h2>
      <table>
        <thead>
          <tr>
            <th>Year</th>
            {SLOTS.map((slot) => (
              <th key={slot}>{slot}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {report.coverage.map((row) => (
            <tr key={row.year}>
              <td>{row.year}</td>
              {SLOTS.map((slot) => (
                <td key={slot}>{cellText(row.cells[slot])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <h2 id="health">R2 health</h2>
      <table>
        <thead>
          <tr>
            <th>Year</th>
            <th>Event</th>
            <th>Stats generated</th>
            <th>Age (hours)</th>
            <th>Rows</th>
            <th>Last date</th>
            <th>Cumulative total</th>
          </tr>
        </thead>
        <tbody>
          {report.health.map((h) => (
            <tr key={h.eventKey}>
              <td>{h.year}</td>
              <td>{h.eventKey}</td>
              <td>{h.generatedAt ?? 'unavailable'}</td>
              <td>{h.generatedAgeHours?.toFixed(1) ?? ''}</td>
              <td>{h.rows ?? ''}</td>
              <td>{h.lastDate ?? ''}</td>
              <td>
                {h.totalCent !== undefined
                  ? `${(h.totalCent / 100).toFixed(0)} ${h.totalCurrency}`
                  : ''}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {AREAS.map((area) => (
        <section key={area}>
          <h2 id={area}>Findings: {area}</h2>
          <FindingsTable findings={report.findings.filter((f) => f.area === area)} />
        </section>
      ))}

      <h2 id="sitemap">Sitemap</h2>
      <table>
        <thead>
          <tr>
            <th>Route</th>
            <th>Kind</th>
            <th>File</th>
          </tr>
        </thead>
        <tbody>
          {report.sitemap.map((r) => (
            <tr key={r.file}>
              <td>{r.route}</td>
              <td>{r.redirects ? 'redirect' : 'page'}</td>
              <td>{r.file}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
