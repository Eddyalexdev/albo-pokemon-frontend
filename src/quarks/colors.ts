export const colors = {
  ink: '#1a1410',
  cream: '#fdf8ee',
  creamSoft: '#f5ecd8',
  gold: '#d4a84b',
  goldDeep: '#a87c1e',
  crimson: '#b23a2a',
  crimsonDeep: '#7a2518',
  forest: '#2d5a3d',
  sky: '#6fb3d9',
} as const;

export type ColorKey = keyof typeof colors;