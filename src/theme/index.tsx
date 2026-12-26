import { useColorScheme } from 'react-native';

import { hues, palette, tint, type ColorScheme, type Colors, type Hue } from './tokens';

export * from './tokens';

export type Theme = {
  scheme: ColorScheme;
  colors: Colors;
  hue: (h: Hue) => { fg: string; bg: string };
};

const themeFor = (scheme: ColorScheme): Theme => ({
  scheme,
  colors: palette[scheme],
  hue: (h) => ({ fg: hues[scheme][h], bg: tint(hues[scheme][h]) }),
});

const THEMES = { light: themeFor('light'), dark: themeFor('dark') };

/** The theme on screen: the phone's, or the one chosen in Settings (React Native's override, app/_layout.tsx). */
export function useTheme(): Theme {
  return THEMES[useColorScheme() === 'dark' ? 'dark' : 'light'];
}
