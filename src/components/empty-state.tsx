import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { colors, radius, space } from '@/constants/theme';

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
}

export function EmptyState({ icon, title, subtitle }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.circle}>
        <Ionicons name={icon} size={30} color={colors.leaf} />
      </View>
      <AppText variant="h3" align="center">
        {title}
      </AppText>
      {subtitle ? (
        <AppText variant="body" color={colors.inkSoft} align="center" style={{ maxWidth: 280 }}>
          {subtitle}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    paddingVertical: space.huge,
    paddingHorizontal: space.lg,
  },
  circle: {
    width: 72,
    height: 72,
    borderRadius: radius.pill,
    backgroundColor: colors.mist,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.xs,
  },
});
