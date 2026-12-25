import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';
import { test } from 'node:test';

// Every component file in src/components names its outermost element with
// data-testid="<FileName>", so a component can be pointed at by the name of its
// file: in the browser's DevTools, in a pasted snippet, or in a Cypress test.
// A component with no outer element of its own (a fragment, or a wrapper around
// another component) gets a `display: contents` Box that carries the name
// without changing the layout. src/components/ui holds library snippets and is
// left out.
// Components that render no element at all, so there is nothing to name.
const RENDERS_NOTHING = new Set(['LocaleRedirect']);

function componentFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      return name === 'ui' ? [] : componentFiles(path);
    }
    return name.endsWith('.tsx') ? [path] : [];
  });
}

test('every component file carries its own name as a data-testid', () => {
  const missing = componentFiles('src/components').filter((file) => {
    const name = basename(file, '.tsx');
    return (
      !RENDERS_NOTHING.has(name) && !readFileSync(file, 'utf8').includes(`data-testid="${name}"`)
    );
  });
  assert.deepEqual(
    missing,
    [],
    `components without a data-testid of their own name:\n${missing.join('\n')}`
  );
});

test('no data-testid names a component that does not exist', () => {
  const names = new Set(componentFiles('src/components').map((f) => basename(f, '.tsx')));
  const stray: string[] = [];
  for (const file of componentFiles('src/components')) {
    for (const match of readFileSync(file, 'utf8').matchAll(/data-testid="([^"]+)"/g)) {
      if (!names.has(match[1])) {
        stray.push(`${file}: ${match[1]}`);
      }
    }
  }
  assert.deepEqual(stray, []);
});
