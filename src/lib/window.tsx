// The window's layout for screens (window-core.ts decides it): `useWindowLayout()`, and the probe the root layout
// mounts once to learn where a folding phone's fold is.
import { useMemo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { create } from 'zustand';

import { FoldView } from '../../modules/offgrid-fold';
import { windowLayout, type Fold, type WindowLayout } from './window-core';

const useFold = create<{ fold: Fold | null }>(() => ({ fold: null }));

export function FoldProbe() {
  if (!FoldView) return null;
  return (
    // The plain view lets touches through: on Android an Expo view ignores `pointerEvents`, and this one covers the app.
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <FoldView
        style={StyleSheet.absoluteFill}
        onFold={({ nativeEvent: { fold } }) => useFold.setState({ fold: fold ? { ...fold, active: !!fold.active } : null })}
      />
    </View>
  );
}

export function useWindowLayout(): WindowLayout {
  const { width, height } = useWindowDimensions();
  const { left } = useSafeAreaInsets();
  const fold = useFold((s) => s.fold);
  return useMemo(() => windowLayout(width, height, fold, left), [width, height, fold, left]);
}
