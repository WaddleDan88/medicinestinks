import { ScrollView } from 'react-native';

import { Chip } from '@/components/ui/chip';
import { FILTERS } from '@/constants/categories';
import { space } from '@/constants/theme';
import type { FilterKey } from '@/data/types';

interface CategoryFilterProps {
  value: FilterKey;
  onChange: (key: FilterKey) => void;
}

/** Horizontal scrolling filter chips for the feed. */
export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: space.md, gap: 8, paddingVertical: 6 }}>
      {FILTERS.map((f) => (
        <Chip
          key={f.key}
          label={f.label}
          icon={f.icon}
          iconSet={f.iconSet}
          color={f.color}
          active={value === f.key}
          onPress={() => onChange(f.key)}
        />
      ))}
    </ScrollView>
  );
}
