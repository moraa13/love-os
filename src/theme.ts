import { Platform } from 'react-native';

export const palette = {
  paper: '#F3EEDC',
  paper2: '#FFFAF0',
  ink: '#141312',
  muted: '#6D685E',
  love: '#FF3F62',
  blue: '#315CFF',
  lime: '#B7F34A',
  lilac: '#D9D1FF',
  soft: '#E8E0C9',
  danger: '#E6324F',
} as const;

export const space = { xs: 6, sm: 10, md: 16, lg: 20, xl: 28, xxl: 40 } as const;
export const radius = { tag: 9, button: 16, card: 25, sheet: 28, pill: 999 } as const;

export const font = {
  display: Platform.select({ web: 'Arial Black, Arial, sans-serif', default: undefined }),
  mono: Platform.select({ ios: 'Menlo', android: 'monospace', web: 'ui-monospace, SFMono-Regular, Menlo, monospace' }),
} as const;

export const shadow = {
  shadowColor: '#281F0A',
  shadowOffset: { width: 0, height: 5 },
  shadowOpacity: 0.13,
  shadowRadius: 10,
  elevation: 4,
} as const;
