import { Text, type TextProps, type TextStyle } from 'react-native';

import { colors, font } from '@/constants/theme';

export type TextVariant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'title'
  | 'body'
  | 'bodyStrong'
  | 'label'
  | 'caption'
  | 'tiny'
  | 'link';

interface Spec {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  letterSpacing?: number;
  color: string;
}

const VARIANTS: Record<TextVariant, Spec> = {
  display: { fontFamily: font.extrabold, fontSize: 30, lineHeight: 36, letterSpacing: -0.5, color: colors.ink },
  h1: { fontFamily: font.extrabold, fontSize: 24, lineHeight: 30, letterSpacing: -0.4, color: colors.ink },
  h2: { fontFamily: font.bold, fontSize: 20, lineHeight: 26, letterSpacing: -0.3, color: colors.ink },
  h3: { fontFamily: font.bold, fontSize: 17, lineHeight: 23, letterSpacing: -0.2, color: colors.ink },
  title: { fontFamily: font.bold, fontSize: 15, lineHeight: 20, color: colors.ink },
  body: { fontFamily: font.regular, fontSize: 15, lineHeight: 22, color: colors.ink },
  bodyStrong: { fontFamily: font.semibold, fontSize: 15, lineHeight: 22, color: colors.ink },
  label: { fontFamily: font.semibold, fontSize: 13, lineHeight: 17, color: colors.ink },
  caption: { fontFamily: font.medium, fontSize: 12.5, lineHeight: 17, color: colors.inkSoft },
  tiny: { fontFamily: font.semibold, fontSize: 11, lineHeight: 14, letterSpacing: 0.2, color: colors.muted },
  link: { fontFamily: font.semibold, fontSize: 14, lineHeight: 19, color: colors.forest },
};

export interface AppTextProps extends TextProps {
  variant?: TextVariant;
  color?: string;
  align?: TextStyle['textAlign'];
  uppercase?: boolean;
}

export function AppText({
  variant = 'body',
  color,
  align,
  uppercase,
  style,
  ...rest
}: AppTextProps) {
  const spec = VARIANTS[variant];
  return (
    <Text
      style={[
        spec,
        color ? { color } : null,
        align ? { textAlign: align } : null,
        uppercase ? { textTransform: 'uppercase' } : null,
        style,
      ]}
      {...rest}
    />
  );
}
