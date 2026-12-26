// The emergency points' look outside the map: one dot as the map draws it (the
// legend in the Puntos sheet) and a cluster of three for that sheet's map button,
// so the button looks like the dots it explains.
import { StyleSheet, View } from 'react-native';

import { useTheme, type Hue } from '@/theme';

import { CATEGORY_HUES } from './labels';

export function PointDot({ hue, off, size = 14 }: { hue: Hue; off?: boolean; size?: number }) {
  const { colors, hue: hueOf } = useTheme();
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: off ? colors.faint : hueOf(hue).fg, borderWidth: 2, borderColor: colors.surface }}
    />
  );
}

/** Three category dots; greyed out while the points are hidden. */
export function PointsGlyph({ off }: { off?: boolean }) {
  const dot = (hue: Hue) => <PointDot hue={hue} off={off} size={11} />;
  return (
    <View style={styles.glyph}>
      {dot(CATEGORY_HUES.health)}
      <View style={styles.row}>
        {dot(CATEGORY_HUES.water)}
        {dot(CATEGORY_HUES.supplies)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  glyph: { alignItems: 'center' },
  row: { flexDirection: 'row', gap: 1, marginTop: -1 },
});
