import assert from 'node:assert/strict';
import { test } from 'node:test';

import { EDITIONS } from './editions.ts';
import { EDITION_VODS } from './editionVods.ts';

test('every legacy edition lists exactly one VOD for each event day', () => {
  for (const edition of EDITIONS.filter((e) => e.structure === 'legacy-stats')) {
    const vods = EDITION_VODS[edition.year];
    assert.ok(vods && vods.length > 0, `${edition.year} has VODs`);
    const days = vods.filter((v) => v.day !== null).map((v) => v.day);
    assert.deepEqual(
      [...days].sort((a, b) => Number(a) - Number(b)),
      Array.from({ length: edition.dayCount }, (_, i) => i + 1),
      `${edition.year} has one VOD per day`
    );
  }
});

test('video ids are unique, well formed, and every entry has a title and duration', () => {
  const ids = new Set<string>();
  for (const [year, vods] of Object.entries(EDITION_VODS)) {
    for (const v of vods) {
      assert.match(v.id, /^[\w-]{11}$/, `${year} id ${v.id}`);
      assert.ok(!ids.has(v.id), `duplicate id ${v.id}`);
      ids.add(v.id);
      assert.ok(
        v.title.length > 0 && v.duration.length > 0,
        `${year} ${v.id} has a title and duration`
      );
    }
  }
});
