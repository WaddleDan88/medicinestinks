import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { getPostType } from '@/constants/categories';
import { colors, radius } from '@/constants/theme';
import type { PostType } from '@/data/types';

import { AppText } from './app-text';
import { Icon } from './icon';

interface TypeTagProps {
  type: PostType;
  size?: 'sm' | 'md';
}

/** The category pill shown on posts. "Pride" gets a celebratory gradient. */
export function TypeTag({ type, size = 'md' }: TypeTagProps) {
  const cfg = getPostType(type);
  const small = size === 'sm';
  const iconSize = small ? 11 : 13;
  const padding = { paddingVertical: small ? 4 : 5, paddingHorizontal: small ? 8 : 10 };

  const label = (
    <AppText
      variant="tiny"
      color={cfg.gradient ? colors.white : cfg.color}
      style={{ fontSize: small ? 10.5 : 11.5, letterSpacing: 0.2 }}>
      {cfg.label}
    </AppText>
  );

  if (cfg.gradient) {
    return (
      <LinearGradient
        colors={cfg.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.pill, padding]}>
        <Icon set={cfg.iconSet} name={cfg.icon} size={iconSize} color={colors.white} />
        {label}
      </LinearGradient>
    );
  }

  return (
    <View style={[styles.pill, padding, { backgroundColor: cfg.tint }]}>
      <Icon set={cfg.iconSet} name={cfg.icon} size={iconSize} color={cfg.color} />
      {label}
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
});
