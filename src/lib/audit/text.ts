// Small text helpers shared by the audit checks.
const JAPANESE = /[぀-ヿ㐀-䶿一-鿿ｦ-ﾟ]/;
const LATIN_LETTER = /[A-Za-z]/;
const PLACEHOLDER = /\{[A-Za-z0-9_]+\}/g;

export function hasJapanese(text: string): boolean {
  return JAPANESE.test(text);
}

export function hasLatinLetters(text: string): boolean {
  return LATIN_LETTER.test(text);
}

// Sorted, de-duplicated list of {name} placeholders, so two strings can be compared.
export function placeholders(text: string): string[] {
  return [...new Set(text.match(PLACEHOLDER) ?? [])].sort();
}

// Flatten nested JSON into dotted keys. Only string leaves are kept.
export function flattenStrings(value: unknown, prefix = ''): Record<string, string> {
  const out: Record<string, string> = {};
  if (typeof value === 'string') {
    out[prefix] = value;
    return out;
  }
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      Object.assign(out, flattenStrings(child, prefix ? `${prefix}.${key}` : key));
    }
  }
  return out;
}
