import assert from 'node:assert/strict';
import { test } from 'node:test';

import { auditJourney } from './audit/journey.ts';
import { journeyData } from './journey-data.ts';

// Problems already known in the real journey data, waiting on values the
// operator has to read from Reddit infographics. Anything not listed here
// fails the test (a new mistake), and an entry that no longer fires also fails
// (fixed, so remove it). See the journey data fixes task.
const KNOWN_OPEN = new Set<string>([
  // 26.91 would be a storm in m/s, so probably km/h. Needs the day 3 infographic.
  'day-3: wind unit',
  // Days 9 and 11 repeat the stats of days 8 and 10. Need their own infographics.
  'day-9: copied stats',
  'day-11: copied stats',
]);

test('the real journey data has no new unit or copy mistakes', () => {
  const found = new Set(
    auditJourney(journeyData)
      .filter((f) => f.message.includes('likely a km/h') || f.message.includes('likely copied'))
      .map((f) => `${f.where}: ${f.message.includes('km/h') ? 'wind unit' : 'copied stats'}`)
  );
  const unexpected = [...found].filter((k) => !KNOWN_OPEN.has(k));
  const stale = [...KNOWN_OPEN].filter((k) => !found.has(k));
  assert.deepEqual(unexpected, [], 'new problems in journey-data.ts');
  assert.deepEqual(stale, [], 'fixed problems still listed in KNOWN_OPEN');
});
