// Design tokens ("Trail": light only, topographic field kit: paper ground, ink green, one blaze-orange accent).
// See docs/STYLE_GUIDE.md — never hard-code these values in screens.
import { Platform, type TextStyle } from 'react-native';

import { bootLanguage, scriptOf, type Script } from '@/i18n';

/** The app has one scheme: light (app.json `userInterfaceStyle`). */
export const palette = {
  light: {
    /** Paper: the ground of every screen. */
    bg: '#EEEFE8',
    /** Tiles, cards and grouped lists. */
    surface: '#E1E4D9',
    /** Inputs and raised fills on a tile: a step lighter than the paper. */
    surfaceAlt: '#F6F7F2',
    surfacePressed: '#D5D9CC',
    /** Hairlines, dividers. */
    border: '#CDD1C4',
    /** Outlines of controls (inputs, chips, secondary buttons). */
    outline: '#B9BEB0',
    tick: '#B9BEB0',
    text: '#1D2B22',
    /** Greys are for secondary text only (subtitles, metadata, placeholders, chevrons). Titles, labels of
     *  actions and anything someone taps to act use `text` (or the accent): never grey. */
    textSecondary: '#3F4D43',
    textTertiary: '#56635A',
    /** Decorative marks only (a separator, an "off" dot), never text someone has to read. */
    faint: '#A9AF9F',
    /** Ink green: the dark blocks (emergency card, send, selected chip). Paper on it. */
    ink: '#1D2B22',
    onInk: '#EEEFE8',
    /** Blaze orange: the one primary action, active tab, progress. Works as fill (white text) and as text on paper. */
    accent: '#C2410C',
    accentSoft: '#F4D9C2',
    onAccent: '#FFFFFF',
    /** Sage: ok / ready. */
    success: '#5E7A5A',
    successSoft: '#DCE4D5',
    warning: '#A15C07',
    warningSoft: '#F3E3C4',
    danger: '#B42318',
    dangerSoft: '#F4D5CF',
    /** Official warning levels (alerts): the meteorological yellow / orange / red. Fill a level mark or chip with the
     *  colour and write on it in `onLevel`; the soft ones tint a row. */
    levelYellow: '#F5C518',
    levelYellowSoft: '#F5EBC4',
    levelOrange: '#F08A1C',
    levelOrangeSoft: '#F6DFC4',
    levelRed: '#EF5350',
    levelRedSoft: '#F6D6D2',
    onLevel: '#1D2B22',
    /** The user's position on the map (puck + compass beam: scripts/maps/make-beam.py). */
    location: '#2563EB',
    /** The map's ground behind the tiles. */
    mapBg: '#E4E7DC',
    /** The reader's optional paper page (dark text on cream); the same cream is in ZimWebView's paper CSS. */
    paper: '#F2E6CE',
    /** A speed limit sign: white, red ring, black figures, like the real one. */
    signFace: '#FFFFFF',
    signRing: '#D93D42',
    signText: '#18171B',
    overlay: 'rgba(29,43,34,0.45)',
    shadow: 'rgba(29,43,34,0.18)',
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ColorToken = keyof (typeof palette)['light'];
export type Colors = { [K in ColorToken]: string };

/** Category hues: icon strokes and subtle tints only, never large fills. Tuned to read on paper. */
export const hues = {
  medicine: '#B42318',
  survival: '#A15C07',
  education: '#3B5BDB',
  diy: '#0F766E',
  agriculture: '#4D7C0F',
  computing: '#6D3FD6',
  reference: '#1D6FB8',
  maps: '#2F7D5B',
  ai: '#1D2B22',
  courses: '#3B5BDB',
  neutral: '#56635A',
} as const;

export type Hue = keyof typeof hues;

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
