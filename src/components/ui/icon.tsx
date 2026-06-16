import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import type { IconSet } from '@/constants/categories';

export interface IconProps {
  set?: IconSet;
  name: string;
  size?: number;
  color?: string;
}

/** Renders an icon from either the Ionicons or MaterialCommunityIcons set. */
export function Icon({ set = 'ion', name, size = 18, color }: IconProps) {
  if (set === 'mci') {
    return <MaterialCommunityIcons name={name as any} size={size} color={color} />;
  }
  return <Ionicons name={name as any} size={size} color={color} />;
}
