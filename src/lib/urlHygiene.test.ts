import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { urlProblems } from './urlHygiene.ts';

test('accepts the clean form of each kind of link', () => {
  const good = [
    'https://www.youtube.com/watch?v=wo9rOMyJ0fM',
    'https://www.youtube.com/@CDawgVA',
    'https://www.twitch.tv/videos/2741782273',
    'https://www.twitch.tv/cdawg',
    'https://old.reddit.com/r/CDawgVA/comments/1sd4vzm/day_1_cyclethon_5_infographics/',
    'https://www.instagram.com/yokohama3588/',
    'https://www.google.com/maps/d/viewer?mid=1Dc53gX_3CWG6RlWrb1NcYAN1rA1ns3o',
    'https://www.google.com/maps/d/embed?mid=1mpRjrWfQ08CMaxfdjmyPFRYA0Zg_Gk4&ll=35.59%2C134.99&z=7',
    'https://maps.google.com/?cid=16479926693861552529',
    'https://primaryimmune.org/get-involved',
  ];
  for (const url of good) {
    assert.deepEqual(urlProblems(url), [], url);
  }
});

test('flags each kind of messy link', () => {
  const bad: [string, string][] = [
    ['http://example.com/', 'use https'],
    ['https://youtu.be/wo9rOMyJ0fM?si=7B4fSmk5d0ZVHz8Y', 'youtu.be'],
    ['https://www.youtube.com/watch?v=wo9rOMyJ0fM&pp=abc', 'v parameter'],
    ['https://youtube.com/watch?v=wo9rOMyJ0fM', 'www.youtube.com'],
    ['https://www.twitch.tv/videos/2741782273?t=01h02m', 'Twitch VOD'],
    ['https://www.reddit.com/r/CDawgVA/', 'old.reddit.com'],
    ['https://instagram.com/butchers_cream', 'www.instagram.com'],
    ['https://www.instagram.com/isamu_sato777/?hl=ja', 'hl'],
    ['https://www.instagram.com/shirahige_cafe', 'slash'],
    ['https://www.google.com.au/maps/place/40N+141E', 'www.google.com'],
    ['https://www.google.com/maps/d/u/1/edit?mid=1Dc53gX', 'My Maps'],
    ['https://www.google.com/maps/d/viewer?mid=1Dc53gX&usp=sharing', 'My Maps'],
    ['https://example.com/page?utm_source=x', 'utm_source'],
  ];
  for (const [url, expected] of bad) {
    const found = urlProblems(url).join(' | ');
    assert.ok(found.includes(expected), `${url} should mention "${expected}", got "${found}"`);
  }
});

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      return sourceFiles(path);
    }
    // The rules file itself quotes example URLs in its messages.
    const skip = name.endsWith('.test.ts') || name === 'urlHygiene.ts';
    return /\.(ts|tsx)$/.test(name) && !skip ? [path] : [];
  });
}

// Every URL written into the app's code and data follows the rules above. URLs
// built from a template (with ${...}) and SVG namespaces are skipped.
test('every URL literal in the source is clean', () => {
  const failures: string[] = [];
  for (const file of sourceFiles('src')) {
    const text = readFileSync(file, 'utf8');
    for (const match of text.matchAll(/https?:\/\/[^\s'"`)\]}>]+/g)) {
      const url = match[0].replace(/[,;.]+$/, '');
      if (url.includes('${') || url.includes('w3.org')) {
        continue;
      }
      const problems = urlProblems(url);
      if (problems.length > 0) {
        failures.push(`${file}: ${url}  ->  ${problems.join('; ')}`);
      }
    }
  }
  assert.deepEqual(failures, [], `unclean URLs:\n${failures.join('\n')}`);
});
