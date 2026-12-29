// Design tokens: two palettes on the same shapes. Light is "Chart" (a nautical chart: pale ground, navy ink, magenta
// accent, sand map); dark is "Night" (near-black ground, ice-blue accent). See docs/STYLE_GUIDE.md: never hard-code
// these values in screens.
import { Platform, type TextStyle } from 'react-native';

import { bootLanguage, scriptOf, type Script } from '@/i18n';

const light = {
  /** The ground of every screen. */
  bg: '#F2F5F8',
  /** Tiles, cards and grouped lists. */
  surface: '#DFE7EF',
  /** Inputs and raised fills on a tile: a step lighter than the ground. */
  surfaceAlt: '#FFFFFF',
  surfacePressed: '#CFDAE5',
  /** Hairlines, dividers. */
  border: '#C5D1DD',
  /** Outlines of controls (inputs, chips, secondary buttons). */
  outline: '#A9B8C7',
  tick: '#A9B8C7',
  text: '#14284B',
  /** Greys are for secondary text only (subtitles, metadata, placeholders, chevrons). Titles, labels of
   *  actions and anything someone taps to act use `text` (or the accent): never grey. */
  textSecondary: '#42536F',
  textTertiary: '#506079',
  /** Decorative marks only (a separator, an "off" dot), never text someone has to read. */
  faint: '#9AA8B8',
  /** The small strong blocks (send, selected toggle, the user's message): navy by day, near-white at night. */
  ink: '#14284B',
  onInk: '#F2F5F8',
  /** The large strong blocks (a guide step, the navigation banner, download totals): dark in both themes, so
   *  half a screen never glares at night. */
  panel: '#14284B',
  onPanel: '#F2F5F8',
  /** The accent where it sits on a panel (progress, a warning). */
  accentOnPanel: '#F08CBF',
  /** The one primary action, active tab, progress, the route. Works as fill (`onAccent` on it) and as text. */
  accent: '#A3155F',
  accentSoft: '#F3D6E5',
  onAccent: '#FFFFFF',
  /** Calling emergency services, and nothing else: never the accent. */
  call: '#B42318',
  onCall: '#FFFFFF',
  /** Ok / ready. */
  success: '#236B69',
  successSoft: '#CFE4E2',
  warning: '#8A4F06',
  warningSoft: '#F3E3C4',
  danger: '#B42318',
  dangerSoft: '#F6D8D3',
  /** Official warning levels (alerts): the meteorological yellow / orange / red. Fill a level mark or chip with the
   *  colour and write on it in `onLevel`; the soft ones tint a row. */
  levelYellow: '#F5C518',
  levelYellowSoft: '#F5EBC4',
  levelOrange: '#F08A1C',
  levelOrangeSoft: '#F6DFC4',
  levelRed: '#EF5350',
  levelRedSoft: '#F6D6D2',
  onLevel: '#1D2B22',
  /** The user's position on the map (puck + compass beam: scripts/maps/make-beam.py) and its white edge. */
  location: '#1D4ED8',
  onLocation: '#FFFFFF',
  /** The map's ground behind the tiles, and the roads and water of the drawn previews. */
  mapBg: '#F3ECD2',
  mapLine: '#C9BE97',
  mapRoad: '#FFFFFF',
  mapWater: '#A9CCE3',
  /** The reader's optional paper page (dark text on cream); the same cream is in ZimWebView's paper CSS. */
  paper: '#F2E6CE',
  /** A speed limit sign: white, red ring, black figures, like the real one. */
  signFace: '#FFFFFF',
  signRing: '#D93D42',
  signText: '#18171B',
  overlay: 'rgba(20,40,75,0.45)',
  /** `bg` and `text` as they look under `overlay`: for a native header, which nothing can be drawn over. */
  overlaidBg: '#8E99AA',
  overlaidText: '#14284B',
  shadow: 'rgba(20,40,75,0.18)',
};

export type ColorToken = keyof typeof light;
export type Colors = Record<ColorToken, string>;

const dark: Colors = {
  bg: '#10191E',
  surface: '#1C292F',
  surfaceAlt: '#26363D',
  surfacePressed: '#2F424A',
  border: '#33464E',
  outline: '#48606A',
  tick: '#48606A',
  text: '#EAF1F2',
  textSecondary: '#A9BBC0',
  textTertiary: '#9AADB3',
  faint: '#5C7078',
  ink: '#EAF1F2',
  onInk: '#10191E',
  panel: '#26363D',
  onPanel: '#EAF1F2',
  accentOnPanel: '#8ED8E8',
  accent: '#8ED8E8',
  accentSoft: '#1F4450',
  onAccent: '#0C2229',
  call: '#D9362B',
  onCall: '#FFFFFF',
  success: '#7CC79A',
  successSoft: '#1E3B30',
  warning: '#E9B45C',
  warningSoft: '#40311A',
  danger: '#FF8A7D',
  dangerSoft: '#4A211E',
  levelYellow: '#F5C518',
  levelYellowSoft: '#3D3515',
  levelOrange: '#F08A1C',
  levelOrangeSoft: '#42301A',
  levelRed: '#EF5350',
  levelRedSoft: '#452322',
  onLevel: '#1D2B22',
  location: '#5B9BFF',
  onLocation: '#FFFFFF',
  mapBg: '#18262B',
  mapLine: '#33474E',
  mapRoad: '#50666E',
  mapWater: '#1F4654',
  paper: '#F2E6CE',
  signFace: '#FFFFFF',
  signRing: '#D93D42',
  signText: '#18171B',
  overlay: 'rgba(0,0,0,0.6)',
  overlaidBg: '#060A0C',
  overlaidText: '#5E6061',
  shadow: 'rgba(0,0,0,0.45)',
};

/** Which one shows: the phone's setting, or the one chosen in Settings (`appearance`, applied in app/_layout.tsx). */
export const palette = { light, dark };

export type ColorScheme = keyof typeof palette;

/** Category hues: icon strokes, map dots and subtle tints only, never large fills. Tuned to read on each ground. */
export const hues = {
  light: {
    medicine: '#B42318',
    survival: '#8F5206',
    education: '#3B5BDB',
    diy: '#0F766E',
    agriculture: '#46720E',
    computing: '#6D3FD6',
    reference: '#1D6FB8',
    maps: '#2B7355',
    ai: '#14284B',
    courses: '#3B5BDB',
    neutral: '#506079',
  },
  dark: {
    medicine: '#FF8A7D',
    survival: '#E9B45C',
    education: '#9DB0FF',
    diy: '#5FD0C5',
    agriculture: '#A9D46A',
    computing: '#BFA3FF',
    reference: '#7DBDF5',
    maps: '#7CC79A',
    ai: '#EAF1F2',
    courses: '#9DB0FF',
    neutral: '#A9BBC0',
  },
} as const;

export type Hue = keyof (typeof hues)['light'];

/** Hue at 16% opacity, for tint backgrounds. */
export function tint(hex: string): string {
  return `${hex}29`;
}

export const space = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
  gutter: 20,
} as const;

/** Soft field-kit corners: chips and inputs (md), tiles and lists (lg), hero blocks (xl), pills for the primary action. */
export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 22,
  pill: 999,
} as const;

/** The script of this launch's language: fonts and text rules follow it (a change of script reloads the app). */
export const script: Script = scriptOf(bootLanguage);

/**
 * Fonts per script. Space Grotesk covers Latin (Turkish included) but not Cyrillic, CJK, Devanagari or Arabic:
 * Russian gets IBM Plex Sans (Plex Mono has Cyrillic too); Japanese, Korean, Chinese, Hindi and Arabic the system font, which
 * on Android is Noto (Sans CJK, Devanagari, Naskh Arabic) and on iOS Apple's (Hiragino and PingFang SC named so Kanji and
 * Hanzi take Japanese and Chinese forms on a phone in another language); Urdu Noto Nastaliq Urdu (bundled on Android, built into iOS).
 * ponytail: Noto Sans JP/KR not bundled (~10 MB each); bundle Noto Sans JP if Android shows Chinese glyph forms.
 */
const FONTS: Record<Script, { ui?: string; mono?: string }> = {
  latin: {
    ui: Platform.select({ web: "'Space Grotesk', system-ui, sans-serif", default: 'Space Grotesk' }),
    mono: Platform.select({ web: "'IBM Plex Mono', ui-monospace, monospace", default: 'IBM Plex Mono' }),
  },
  cyrillic: { ui: 'IBM Plex Sans', mono: 'IBM Plex Mono' },
  japanese: { ui: Platform.OS === 'ios' ? 'Hiragino Sans' : undefined },
  korean: {},
  chinese: { ui: Platform.OS === 'ios' ? 'PingFang SC' : undefined },
  devanagari: {},
  arabic: {},
  urdu: { ui: 'Noto Nastaliq Urdu' },
};

/** Scripts with upper and lower case: only these get the uppercase mono labels and tracked (letter-spaced) text. */
export const scriptHasCase = script === 'latin' || script === 'cyrillic';

/**
 * Line height relative to the Latin design: Devanagari's marks above and below, Arabic's, and Nastaliq's steep
 * diagonal stacks need taller lines or they clip. Applied by <Text> to every line height it renders.
 */
export const lineHeightScale = { latin: 1, cyrillic: 1, japanese: 1.1, korean: 1.1, chinese: 1.1, devanagari: 1.25, arabic: 1.2, urdu: 1.8 }[script];

/** UI font: text, titles and figures (Space Grotesk in Latin). Uppercase labels use `monoFamily` through `typography`. */
export const fontFamily = FONTS[script].ui;
/** Titles, figures and button labels: the same font, bold and tightly tracked. */
export const displayFamily = fontFamily;
/** Labels, sizes and code: IBM Plex Mono; scripts without it use the UI font. */
export const monoFamily = FONTS[script].mono ?? fontFamily;

type Variant = Pick<TextStyle, 'fontFamily' | 'fontSize' | 'lineHeight' | 'fontWeight' | 'letterSpacing' | 'textTransform'>;

export const typography = {
  display: { fontFamily: displayFamily, fontSize: 30, lineHeight: 34, fontWeight: '700', letterSpacing: -0.9 },
  title1: { fontFamily: displayFamily, fontSize: 26, lineHeight: 30, fontWeight: '700', letterSpacing: -0.7 },
  title2: { fontFamily: displayFamily, fontSize: 21, lineHeight: 26, fontWeight: '700', letterSpacing: -0.4 },
  title3: { fontFamily: displayFamily, fontSize: 18, lineHeight: 23, fontWeight: '700', letterSpacing: -0.2 },
  headline: { fontFamily, fontSize: 16, lineHeight: 22, fontWeight: '700', letterSpacing: -0.1 },
  body: { fontFamily, fontSize: 16, lineHeight: 24, fontWeight: '400', letterSpacing: 0 },
  callout: { fontFamily, fontSize: 15, lineHeight: 21, fontWeight: '500', letterSpacing: 0 },
  footnote: { fontFamily, fontSize: 13, lineHeight: 18, fontWeight: '500', letterSpacing: 0 },
  caption: { fontFamily, fontSize: 12, lineHeight: 16, fontWeight: '500', letterSpacing: 0.1 },
  overline: scriptHasCase
    ? { fontFamily: monoFamily, fontSize: 11, lineHeight: 14, fontWeight: '500', letterSpacing: 0.7, textTransform: 'uppercase' }
    : { fontFamily: monoFamily, fontSize: 12, lineHeight: 16, fontWeight: '500', letterSpacing: 0 },
} satisfies Record<string, Variant>;

export type TypographyVariant = keyof typeof typography;

export const motion = {
  press: 120,
  state: 220,
  screen: 320,
  spring: { damping: 18, stiffness: 220 },
} as const;

export const hitSlop = { top: 8, bottom: 8, left: 8, right: 8 } as const;

/** Content column on wide screens (iPad): full width up to this, then centred. */
export const layout = {
  maxContentWidth: 720,
  /** Spread into a container's style to centre it within that width. */
  column: { width: '100%', maxWidth: 720, alignSelf: 'center' },
} as const;
