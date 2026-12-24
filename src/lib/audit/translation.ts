import { flattenStrings, hasJapanese, hasLatinLetters, placeholders } from './text.ts';
import { finding } from './types.ts';
import type { Finding } from './types.ts';

// Words that are legitimately the same in EN and JA (brand names). A string
// made only of these words, or a single token with no spaces (a URL, "JST",
// "r/CDawgVA"), is not reported as untranslated. Keep this short.
const SAME_IN_BOTH_LANGUAGES = new Set<string>([
  'API',
  'CDawgVA',
  'Cyclethon',
  'Discord',
  'Reddit',
  'Tiltify',
  'Twitch',
  'YouTube',
]);

function legitimatelyIdentical(text: string): boolean {
  const words = text.trim().split(/\s+/);
  return words.length === 1 || words.every((w) => SAME_IN_BOTH_LANGUAGES.has(w));
}

const MIN_LENGTH_FOR_RATIO = 20;
// JA text is normally shorter than EN by character count. These bounds flag
// only the extremes, which usually mean a truncated or untranslated string.
const RATIO_TOO_LONG = 2.5;
const RATIO_TOO_SHORT = 0.15;

// Compare the EN and JA message catalogues. Objective checks only: this finds
// candidates for human review, it does not judge translation quality.
export function auditMessages(en: unknown, ja: unknown): Finding[] {
  const enFlat = flattenStrings(en);
  const jaFlat = flattenStrings(ja);
  const findings: Finding[] = [];

  for (const key of Object.keys(enFlat).sort()) {
    const enText = enFlat[key];
    const jaText = jaFlat[key];

    if (enText.trim() === '') {
      findings.push(finding('translation', 'warn', key, 'EN string is empty'));
    }
    if (jaText === undefined) {
      findings.push(finding('translation', 'error', key, 'missing in JA'));
      continue;
    }
    if (jaText.trim() === '') {
      findings.push(finding('translation', 'error', key, 'JA string is empty'));
      continue;
    }

    const samePlaceholders = placeholders(enText).join(',') === placeholders(jaText).join(',');
    if (!samePlaceholders) {
      findings.push(
        finding(
          'translation',
          'error',
          key,
          `placeholders differ: EN [${placeholders(enText).join(', ')}] vs JA [${placeholders(jaText).join(', ')}]`
        )
      );
    }

    if (jaText === enText) {
      if (hasLatinLetters(enText) && !legitimatelyIdentical(enText)) {
        findings.push(
          finding('translation', 'warn', key, 'JA is identical to EN (likely untranslated)')
        );
      }
      continue;
    }

    if (hasLatinLetters(jaText) && !hasJapanese(jaText)) {
      findings.push(finding('translation', 'warn', key, 'JA has no Japanese characters'));
    }

    if (enText.length >= MIN_LENGTH_FOR_RATIO) {
      const ratio = jaText.length / enText.length;
      if (ratio > RATIO_TOO_LONG) {
        findings.push(
          finding('translation', 'info', key, `JA is ${ratio.toFixed(1)}x the EN length`)
        );
      } else if (ratio < RATIO_TOO_SHORT) {
        findings.push(
          finding('translation', 'warn', key, `JA is only ${ratio.toFixed(2)}x the EN length`)
        );
      }
    }
  }

  for (const key of Object.keys(jaFlat).sort()) {
    if (!(key in enFlat)) {
      findings.push(finding('translation', 'error', key, 'present in JA but missing in EN'));
    }
  }

  return findings;
}
