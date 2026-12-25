// Chart colours as CSS variables of the theme tokens (src/lib/theme.ts). They follow the colour
// mode on their own, so charts need no colour-mode hook.
export const CHART_COLORS = {
  axis: 'var(--chakra-colors-fg-subtle)',
  bar: 'var(--chakra-colors-chart-bar)',
  barActive: 'var(--chakra-colors-chart-bar-active)',
  cursor: 'var(--chakra-colors-bg-muted)',
  grid: 'var(--chakra-colors-border)',
  line: 'var(--chakra-colors-chart-line)',
  panel: 'var(--chakra-colors-bg-subtle)',
  tooltipBg: 'var(--chakra-colors-bg-panel)',
  tooltipBorder: 'var(--chakra-colors-border)',
  tooltipText: 'var(--chakra-colors-fg)',
} as const;
