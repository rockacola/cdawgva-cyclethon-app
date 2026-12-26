import { useEffect, useState } from 'react';

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const NUMBER = /\d[\d,]*(?:\.\d+)?/;

// Formats `n` the way `sample` was written: same decimals, thousands commas only
// if the sample had them.
function formatLike(sample: string, n: number) {
  const decimals = sample.includes('.') ? sample.length - sample.indexOf('.') - 1 : 0;
  const fixed = n.toFixed(decimals);
  if (!sample.includes(',')) {
    return fixed;
  }
  const [whole, fraction] = fixed.split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return fraction ? `${grouped}.${fraction}` : grouped;
}

// The first number in each text, scaled by progress, the rest of the text kept.
function scale(text: string, progress: number) {
  const match = NUMBER.exec(text);
  if (!match) {
    return text;
  }
  const target = Number(match[0].replace(/,/g, ''));
  return (
    text.slice(0, match.index) +
    formatLike(match[0], target * progress) +
    text.slice(match.index + match[0].length)
  );
}

// Counts the first number of each text up from zero once, when the component
// first shows. The first render, and anyone who asked for less motion, gets the
// final texts, so server output and tests see the real values.
export function useCountUpTexts(texts: string[], duration = 900) {
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(1);

  useEffect(
    function countUpOnce() {
      if (reduced) {
        return;
      }
      let start: number | null = null;
      let frame = 0;
      function tick(now: number) {
        start ??= now;
        const t = Math.min((now - start) / duration, 1);
        setProgress(1 - Math.pow(1 - t, 3));
        if (t < 1) {
          frame = requestAnimationFrame(tick);
        }
      }
      frame = requestAnimationFrame(tick);
      return function stop() {
        cancelAnimationFrame(frame);
      };
    },
    // Once per mount, later changes to the texts show at once
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [reduced]
  );

  return progress >= 1 ? texts : texts.map((text) => scale(text, progress));
}
