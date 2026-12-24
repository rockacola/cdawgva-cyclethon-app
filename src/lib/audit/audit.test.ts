import assert from 'node:assert/strict';
import { test } from 'node:test';

import { buildCoverage, missingSlots } from './coverage.ts';
import { auditJourney } from './journey.ts';
import { auditRegistry, auditStats } from './registry.ts';
import { flattenStrings, hasJapanese, placeholders } from './text.ts';
import { auditMessages } from './translation.ts';
import { countBySeverity } from './types.ts';

const wheres = (findings: { where: string }[]) => findings.map((f) => f.where);

test('text helpers', () => {
  assert.equal(hasJapanese('こんにちは'), true);
  assert.equal(hasJapanese('Hello'), false);
  assert.deepEqual(placeholders('{b} and {a} and {b}'), ['{a}', '{b}']);
  assert.deepEqual(flattenStrings({ a: { b: 'x', c: 1 }, d: 'y' }), { 'a.b': 'x', d: 'y' });
});

test('auditMessages flags missing, empty, identical, no-Japanese and placeholder problems', () => {
  const en = {
    a: 'Hello there everyone',
    b: 'Total {count} items',
    c: 'Cyclethon',
    c2: 'CDawgVA Discord',
    c3: 'r/CDawgVA',
    c4: 'Tiltify donations',
    d: 'Only in EN',
    e: 'Another sentence here',
    f: 'Fine',
  };
  const ja = {
    a: 'Hello there everyone',
    b: '{total} 件',
    c: 'Cyclethon',
    c2: 'CDawgVA Discord',
    c3: 'r/CDawgVA',
    c4: 'Tiltify donations',
    e: 'Another sentence in romaji',
    f: '',
    g: 'extra',
  };
  const findings = auditMessages(en, ja);
  const byKey = (key: string) => findings.filter((f) => f.where === key).map((f) => f.message);

  assert.match(byKey('a').join(), /identical to EN/);
  assert.match(byKey('b').join(), /placeholders differ/);
  assert.deepEqual([...byKey('c'), ...byKey('c2'), ...byKey('c3')], []);
  assert.match(byKey('c4').join(), /identical to EN/);
  assert.match(byKey('d').join(), /missing in JA/);
  assert.match(byKey('e').join(), /no Japanese characters/);
  assert.match(byKey('f').join(), /empty/);
  assert.match(byKey('g').join(), /missing in EN/);
});

test('auditMessages is clean for a well-formed pair and flags a length outlier', () => {
  const clean = auditMessages({ x: 'Page {n} of {total}' }, { x: '{n} / {total} ページ' });
  assert.deepEqual(clean, []);

  const short = auditMessages(
    { x: 'A fairly long English sentence about donations.' },
    { x: 'あ' }
  );
  assert.match(short[0].message, /only 0\.0\dx/);
});

test('auditJourney flags missing JA, duplicates and gaps', () => {
  const findings = auditJourney([
    {
      destination: 'Aomori',
      destinationJa: '青森',
      dayKey: 'day-1',
      distanceKm: 70,
      mapEmbedUrl: 'https://example.com/map',
      mapLocations: [
        { id: 'l1', title: 'Shrine', titleJa: '神社' },
        { id: 'l2', title: 'Cafe' },
      ],
    },
    {
      destination: 'Hakodate',
      dayKey: 'day-1',
      mapLocations: [{ id: 'l1', title: 'Fort', titleJa: 'Fort' }],
    },
  ]);
  const messages = findings.map((f) => `${f.where}: ${f.message}`);

  assert.ok(messages.some((m) => m === 'day-1: duplicate dayKey'));
  assert.ok(messages.some((m) => m.includes('day-1 / l2') && m.includes('missing JA')));
  assert.ok(messages.some((m) => m.includes('duplicate map location id')));
  assert.ok(messages.some((m) => m.includes('destination: missing JA')));
  assert.ok(messages.some((m) => m.includes('JA identical to EN')));
  assert.ok(messages.some((m) => m.includes('no mapEmbedUrl')));
  assert.equal(wheres(findings).includes('day-1 / l1'), true);
});

test('auditRegistry checks dayCount against journey and history', () => {
  const findings = auditRegistry({
    editions: [
      { dayCount: 15, eventKey: 'cyclethon-5', year: 2026 },
      { dayCount: 8, eventKey: 'cyclethon-1', year: 2022 },
      { dayCount: 9, eventKey: 'cyclethon-1', year: 2022 },
    ],
    journeyDayCountByYear: { 2026: 14 },
    series: [
      { dailyTotals: new Array(15).fill(null), year: 2026 },
      { dailyTotals: new Array(7).fill(null), year: 2022 },
      { dailyTotals: [], year: 2030 },
    ],
  });
  const messages = findings.map((f) => f.message);

  assert.ok(messages.some((m) => m.includes('15 but there are 14 journey entries')));
  assert.ok(messages.some((m) => m.includes('8 but cyclethonHistory has 7')));
  assert.ok(messages.some((m) => m === 'duplicate edition year'));
  assert.ok(messages.some((m) => m.startsWith('duplicate eventKey')));
  assert.ok(messages.some((m) => m === 'cyclethonHistory series has no edition'));
});

test('auditStats finds row count, duplicate, order and gap problems', () => {
  const edition = { dayCount: 4, eventKey: 'cyclethon-9', year: 2099 };

  assert.deepEqual(
    auditStats(edition, {
      dailyTotalDates: ['2099-01-01', '2099-01-02', '2099-01-03', '2099-01-04'],
    }),
    []
  );

  const bad = auditStats(edition, {
    dailyTotalDates: ['2099-01-01', '2099-01-01', '2099-01-05', '2099-01-04'],
  }).map((f) => f.message);
  assert.ok(bad.includes('duplicate date 2099-01-01'));
  assert.ok(bad.some((m) => m.startsWith('gap of 3 day(s)')));
  assert.ok(bad.some((m) => m.startsWith('dates out of order')));

  assert.equal(auditStats(edition, { dailyTotalDates: [] })[0].severity, 'error');
  assert.match(auditStats(edition, { dailyTotalDates: ['nope'] })[0].message, /unparseable/);
  assert.match(
    auditStats(edition, { dailyTotalDates: ['2099-01-01'] })[0].message,
    /1 rows but dayCount is 4/
  );
});

test('buildCoverage derives present, partial, missing, na and unknown', () => {
  const rows = buildCoverage({
    content: {
      2022: { highlights: [{}, {}], newsLinks: [], recapVideoUrl: 'https://example.com/v' },
    },
    editions: [
      { dayCount: 8, eventKey: 'cyclethon-1', year: 2022 },
      { dayCount: 15, eventKey: 'cyclethon-5', year: 2026 },
    ],
    journeyDayCountByYear: { 2026: 15 },
    r2ByEventKey: { 'cyclethon-1': { hasLedger: true, hasStats: true, snapshotDays: 3 } },
  });

  const y2022 = rows[0].cells;
  assert.equal(y2022.stats.status, 'present');
  assert.deepEqual(y2022.snapshots, { count: 3, expected: 8, status: 'partial' });
  assert.equal(y2022.recapVideo.status, 'present');
  assert.equal(y2022.news.status, 'missing');
  assert.equal(y2022.highlights.status, 'partial');
  assert.equal(y2022.journey.status, 'missing');

  const y2026 = rows[1].cells;
  assert.equal(y2026.stats.status, 'unknown');
  assert.equal(y2026.recapVideo.status, 'na');
  assert.equal(y2026.journey.status, 'present');

  const missing = missingSlots(rows).map((m) => `${m.year}:${m.slot}`);
  assert.ok(missing.includes('2022:news'));
  assert.ok(missing.includes('2022:journey'));
  assert.equal(
    missing.some((m) => m.startsWith('2026')),
    false
  );
});

test('countBySeverity tallies findings', () => {
  const counts = countBySeverity([
    { area: 'journey', message: '', severity: 'warn', where: '' },
    { area: 'journey', message: '', severity: 'warn', where: '' },
    { area: 'journey', message: '', severity: 'error', where: '' },
  ]);
  assert.deepEqual(counts, { error: 1, info: 0, warn: 2 });
});
