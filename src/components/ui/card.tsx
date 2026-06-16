import { View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius, shadow } from '@/constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Drop the soft shadow (e.g. for nested or flat cards). */
  flat?: boolean;
}

export function Card({ children, style, flat }: CardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: colors.card,
          borderRadius: radius.xl,
          borderWidth: 1,
          borderColor: colors.lineSoft,
        },
        !flat && shadow.card,
        style,
      ]}>
      {children}
    </View>
  );
}
