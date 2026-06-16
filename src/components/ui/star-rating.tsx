import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';

import { colors } from '@/constants/theme';

import { AppText } from './app-text';

interface StarRatingProps {
  rating: number; // 0–5, halves supported in display mode
  size?: number;
  color?: string;
  showValue?: boolean;
  interactive?: boolean;
  onChange?: (value: number) => void;
}

export function StarRating({
  rating,
  size = 16,
  color = colors.star,
  showValue,
  interactive,
  onChange,
}: StarRatingProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map((i) => {
        let name: keyof typeof Ionicons.glyphMap = 'star-outline';
        if (interactive) {
          name = rating >= i ? 'star' : 'star-outline';
        } else if (rating >= i) {
          name = 'star';
        } else if (rating >= i - 0.5) {
          name = 'star-half';
        }

        const glyph = <Ionicons name={name} size={size} color={color} />;

        if (interactive) {
          return (
            <Pressable
              key={i}
              onPress={() => onChange?.(i)}
              hitSlop={6}
              style={{ paddingHorizontal: 2 }}>
              {glyph}
            </Pressable>
          );
        }
        return (
          <View key={i} style={{ paddingHorizontal: 1 }}>
            {glyph}
          </View>
        );
      })}
      {showValue ? (
        <AppText variant="label" color={colors.inkSoft} style={{ marginLeft: 6, fontSize: 13 }}>
          {rating.toFixed(1)}
        </AppText>
      ) : null}
    </View>
  );
}
