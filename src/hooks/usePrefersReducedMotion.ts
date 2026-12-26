import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return function unsubscribe() {
    media.removeEventListener('change', onChange);
  };
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

// True when the visitor asked the system for less motion. The server renders
// with motion on, the client corrects it on hydration.
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
