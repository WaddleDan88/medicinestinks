import { Pressable, type StyleProp, type ViewStyle } from 'react-native';

import type { IconSet } from '@/constants/categories';
import { colors } from '@/constants/theme';

import { Icon } from './icon';

interface IconButtonProps {
  name: string;
  set?: IconSet;
  size?: number;
  color?: string;
  bg?: string;
  diameter?: number;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function IconButton({
  name,
  set = 'ion',
  size = 22,
  color = colors.ink,
  bg,
  diameter = 40,
  onPress,
  style,
}: IconButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [
        {
          width: diameter,
          height: diameter,
          borderRadius: diameter / 2,
          alignItems: 'center',
          justifyContent: 'center',
        },
        bg ? { backgroundColor: bg } : null,
        pressed && { opacity: 0.6 },
        style,
      ]}>
      <Icon set={set} name={name} size={size} color={color} />
    </Pressable>
  );
}
