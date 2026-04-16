import { colors } from './colors';

export const tokens = {
  shadow: '0 10px 30px rgba(26, 20, 16, 0.25)',
  shadowLg: '0 24px 60px rgba(26, 20, 16, 0.35)',
  border: `3px solid ${colors.ink}`,
  borderRadius: '12px',
  borderRadiusLg: '20px',
  transition: 'transform 0.08s ease, box-shadow 0.08s ease',
} as const;

export const gameFonts = {
  heading: "'Bungee', system-ui, sans-serif",
  body: "'Fraunces', Georgia, serif",
  mono: "'JetBrains Mono', monospace",
} as const;