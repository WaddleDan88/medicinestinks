import { Image } from 'expo-image';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { colors } from '@/constants/theme';

interface AvatarProps {
  uri: string;
  size?: number;
  /** Draw a soft ring around the avatar. */
  ring?: boolean;
  ringColor?: string;
  style?: StyleProp<ViewStyle>;
}

export function Avatar({ uri, size = 40, ring, ringColor = colors.white, style }: AvatarProps) {
  const inner = (
    <Image
      source={uri}
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.mist }}
      contentFit="cover"
      transition={250}
    />
  );

  if (!ring) return <View style={style}>{inner}</View>;

  return (
    <View
      style={[
        {
          padding: 2,
          borderRadius: (size + 6) / 2,
          backgroundColor: ringColor,
        },
        style,
      ]}>
      {inner}
    </View>
  );
}
