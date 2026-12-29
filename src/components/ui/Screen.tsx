import type { ReactNode, Ref } from 'react';
import { Platform, ScrollView, View, type ScrollViewInstance, type ScrollViewProps, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { layout, space, useTheme } from '@/theme';

import { Text } from './Text';

type Props = ScrollViewProps & {
  /** The scroll view, to scroll it from code. */
  ref?: Ref<ScrollViewInstance>;
  children: ReactNode;
  /** Disable scrolling (e.g. full-screen content). */
  static?: boolean;
  padded?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  /** Large title drawn in the content (tab roots), with optional trailing actions. */
  title?: string;
  headerRight?: ReactNode;
  /** The stack header is transparent (`headerTransparent`) and the content scrolls behind it. */
  transparentHeader?: boolean;
};

/**
 * Standard screen container. Works with native large-title headers
 * (contentInsetAdjustmentBehavior="automatic") and leaves room for the tab bar.
 */
export function Screen({ children, static: isStatic, padded = true, contentStyle, title, headerRight, transparentHeader, ...rest }: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  if (isStatic) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <View style={[{ flex: 1 }, layout.column, padded && { paddingHorizontal: space.gutter }, contentStyle]}>{children}</View>
      </View>
    );
  }
  // A titled screen opts out of the automatic content inset, so it clears the status bar itself.
  const titleTop = insets.top + space.md;
  // Screens in the tabs end above the tab bar (their bottom inset is 0), and outside tabs iOS' automatic
  // content inset clears the home indicator. Android modals draw under the gesture bar.
  const bottom = (Platform.OS === 'android' ? insets.bottom : 0) + space.xxxl;
  // Behind a transparent header the content starts at the top of the window. Without a title iOS' automatic content
  // inset clears the header; with one (inset 'never') or on Android, clear the status bar and the header by hand.
  const headerHeight = Platform.OS === 'ios' ? 44 : 56;
  const underHeader = transparentHeader && (Platform.OS === 'android' || title) ? insets.top + headerHeight : 0;
  const top = underHeader ? underHeader + (title ? space.sm : 0) : title ? titleTop : space.sm;
  return (
    <ScrollView
      contentInsetAdjustmentBehavior={title ? 'never' : 'automatic'}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      style={{ flex: 1, backgroundColor: colors.bg }}
      {...rest}
      contentContainerStyle={[
        layout.column,
        padded && { paddingHorizontal: space.gutter },
        { paddingTop: top, paddingBottom: bottom },
        contentStyle,
      ]}>
      {title ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: space.lg, gap: space.md }}>
          <Text variant="display" accessibilityRole="header" numberOfLines={1} style={{ flexShrink: 1 }}>
            {title}
          </Text>
          {headerRight}
        </View>
      ) : null}
      {children}
    </ScrollView>
  );
}
