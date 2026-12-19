import { Children } from 'react';
import { Text as RNText, StyleSheet, type TextProps as RNTextProps, type TextStyle } from 'react-native';

import { bootLanguage } from '@/i18n';
import { fontFamily, lineHeightScale, scriptHasCase, typography, useTheme, type ColorToken, type TypographyVariant } from '@/theme';

export type TextProps = RNTextProps & {
  variant?: TypographyVariant;
  color?: ColorToken;
  /** Raw color override, e.g. a category hue. Prefer `color`. */
  tint?: string;
  align?: TextStyle['textAlign'];
  weight?: TextStyle['fontWeight'];
  tabular?: boolean;
};

/**
 * Uppercase in the app's language, not the phone's (React Native's textTransform follows the phone): Turkish dotted
 * i becomes İ, not I.
 */
const upper = (s: string) => (bootLanguage === 'tr' ? s.replace(/i/g, 'İ') : s).toUpperCase();

export function Text({ variant = 'body', color = 'text', tint, align, weight, tabular, style, children, ...rest }: TextProps) {
  const { colors } = useTheme();
  const flat = StyleSheet.flatten([
    { fontFamily, color: tint ?? colors[color] },
    typography[variant],
    align && { textAlign: align },
    weight && { fontWeight: weight },
    tabular && { fontVariant: ['tabular-nums'] },
    style,
  ]) as TextStyle;
  const uppercase = flat.textTransform === 'uppercase';
  return (
    <RNText
      {...rest}
      style={[
        flat,
        uppercase && { textTransform: 'none' },
        // Tracking pulls apart Arabic joins and Devanagari conjuncts; scripts without case get no tiny labels either.
        !scriptHasCase && { letterSpacing: 0, fontSize: Math.max(flat.fontSize ?? 12, 12) },
        lineHeightScale !== 1 && flat.lineHeight ? { lineHeight: Math.round(flat.lineHeight * lineHeightScale) } : null,
      ]}>
      {uppercase ? Children.map(children, (c) => (typeof c === 'string' ? upper(c) : c)) : children}
    </RNText>
  );
}
