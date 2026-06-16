import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { colors, radius, space } from '@/constants/theme';

/** The Canna wordmark + leaf glyph. */
export function BrandMark() {
  return (
    <View style={styles.brand}>
      <LinearGradient
        colors={[colors.forest, colors.leaf]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.brandGlyph}>
        <Ionicons name="leaf" size={18} color={colors.white} />
      </LinearGradient>
      <AppText variant="h1" style={{ fontSize: 22 }}>
        Canna
      </AppText>
    </View>
  );
}

interface ScreenHeaderProps {
  title?: string;
  subtitle?: string;
  brand?: boolean;
  left?: React.ReactNode;
  right?: React.ReactNode;
  border?: boolean;
}

export function ScreenHeader({
  title,
  subtitle,
  brand,
  left,
  right,
  border = false,
}: ScreenHeaderProps) {
  return (
    <View style={[styles.header, border && styles.border]}>
      <View style={styles.leftGroup}>
        {left}
        {brand ? (
          <BrandMark />
        ) : (
          <View style={{ flex: 1 }}>
            {title ? (
              <AppText variant="h1" numberOfLines={1}>
                {title}
              </AppText>
            ) : null}
            {subtitle ? (
              <AppText variant="caption" color={colors.muted}>
                {subtitle}
              </AppText>
            ) : null}
          </View>
        )}
      </View>
      {right ? <View style={styles.rightGroup}>{right}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    minHeight: 52,
    gap: space.sm,
  },
  border: { borderBottomWidth: 1, borderBottomColor: colors.line },
  leftGroup: { flexDirection: 'row', alignItems: 'center', gap: space.sm, flex: 1 },
  rightGroup: { flexDirection: 'row', alignItems: 'center', gap: space.xs },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandGlyph: {
    width: 34,
    height: 34,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
