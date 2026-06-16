import { Pressable, StyleSheet } from 'react-native';

import type { IconSet } from '@/constants/categories';
import { colors, radius } from '@/constants/theme';

import { AppText } from './app-text';
import { Icon } from './icon';

interface ChipProps {
  label: string;
  icon?: string;
  iconSet?: IconSet;
  color?: string;
  active?: boolean;
  onPress?: () => void;
}

/** A selectable pill — used for feed filters, effects, flavours, etc. */
export function Chip({ label, icon, iconSet = 'ion', color = colors.forest, active, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        active
          ? { backgroundColor: color, borderColor: color }
          : { backgroundColor: colors.card, borderColor: colors.line },
        pressed && { opacity: 0.85 },
      ]}>
      {icon ? (
        <Icon set={iconSet} name={icon} size={14} color={active ? colors.white : color} />
      ) : null}
      <AppText variant="label" color={active ? colors.white : colors.ink} style={styles.label}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 13,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  label: { fontSize: 13 },
});
