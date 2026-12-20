// iPhone Duo keeps its camera and clock in a strip down the right side, not along the top, and the system counts it as
// a right inset. Every stack passes this as its `screenLayout`, so no screen has to know. It measures each screen
// where it really is: a sheet or a card in the middle of an open Duo isn't under the strip and loses nothing.
import type { ReactElement, ReactNode } from 'react';
import { View } from 'react-native';
import { SafeAreaInsetsContext, SafeAreaProvider, useSafeAreaInsets, type EdgeInsets } from 'react-native-safe-area-context';

type Args = { children: ReactElement; options: object };

export function screenLayout({ children, options }: Args): ReactElement {
  // A sheet as tall as its content is measured by that content, which a filling view would hide. It sits at the bottom.
  if ('sheetAllowedDetents' in options && options.sheetAllowedDetents === 'fitToContents') return children;
  return <SideInset>{children}</SideInset>;
}

function SideInset({ children }: { children: ReactNode }) {
  const outer = useSafeAreaInsets();
  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      <Padded outer={outer}>{children}</Padded>
    </SafeAreaProvider>
  );
}

function Padded({ outer, children }: { outer: EdgeInsets; children: ReactNode }) {
  const { right } = useSafeAreaInsets();
  return (
    <SafeAreaInsetsContext.Provider value={{ ...outer, right: 0 }}>
      <View style={{ flex: 1, paddingRight: right }}>{children}</View>
    </SafeAreaInsetsContext.Provider>
  );
}
