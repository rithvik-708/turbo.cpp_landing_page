/**
 * Midnight Graphite — the Turbo.cpp visual identity.
 * Mirrors the CSS custom properties in app/globals.css so Canvas and
 * JS-generated SVG/inline styles use exactly the same palette.
 */
export const THEME = {
  bg: '#080B12',
  bg2: '#0D121C',
  surface: '#141C29',
  text: '#E8EDF5',
  muted: '#9BA8BA',
  dim: '#64748B',
  highlight: '#F8FAFC',
  accent: '#42D9F5', // electric cyan: active states, data flow, primary CTAs
  accent2: '#78AFFF', // ice blue: secondary technical elements, diagrams
  warn: '#FFB86B', // warm amber: warnings and technical annotations
  amberDeep: '#E8964F',
  cyanDeep: '#2FB4D1',
  bad: '#F38B8B',
  onAccent: '#061018', // dark text on cyan
  border: 'rgba(148,163,184,.13)',
  borderHover: 'rgba(66,217,245,.45)',
  glowCyan: 'rgba(66,217,245,.12)',
  glowBlue: 'rgba(120,175,255,.10)',
  /** Pipeline connector in the hero when a stage is hovered. */
  pathHot: 'rgba(66,217,245,.7)',
  pathIdle: 'rgba(148,163,184,.22)',
  /** OpenMP chunk hue range (cyan → ice blue). */
  chunkHueFrom: 188,
  chunkHueSpan: 32,
} as const;

export type Theme = typeof THEME;
