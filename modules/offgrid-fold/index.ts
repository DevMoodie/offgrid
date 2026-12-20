// JS API of the fold module: a view that fills the window and reports where a folding phone's fold crosses it
// (iPhone Duo, Galaxy Z Fold). Null in a build without the module.
import { requireNativeView, requireOptionalNativeModule } from 'expo';
import type { ViewProps } from 'react-native';

/** The fold in the window's coordinates. `active`: the phone is half open (flat, the fold is there but doesn't show). */
export type NativeFold = { x: number; y: number; width: number; height: number; active: number };

type Props = ViewProps & { onFold: (e: { nativeEvent: { fold: NativeFold | null } }) => void };

export const FoldView = requireOptionalNativeModule('OffgridFold') ? requireNativeView<Props>('OffgridFold') : null;
