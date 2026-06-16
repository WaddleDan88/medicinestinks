/**
 * Canna — design tokens.
 *
 * A single cohesive "warm botanical" light theme: deep forest greens paired
 * with amber / terpene accents on a soft cream canvas. We intentionally avoid
 * neon "stoner" greens in favour of muted, natural tones.
 */

export const colors = {
  // Greens (botanical)
  canopy: '#16321F', // darkest green, near-black
  forest: '#2C5A3B', // primary brand green
  pine: '#3C6E4B',
  leaf: '#5C8A66',
  sage: '#86A98C',
  sageSoft: '#B9D0BC',
  mist: '#E7EFE4', // pale green tint (chips / fills)

  // Amber / terpene accents
  amber: '#C77D33', // primary accent
  honey: '#E2A24A',
  gold: '#D9A441',
  terpene: '#F3E2C8', // pale amber tint

  // Warm neutrals
  cream: '#FAF6EC', // app background
  sand: '#F2ECDD',
  card: '#FFFFFF',
  ink: '#1A2A1F', // primary text (greenish near-black)
  inkSoft: '#586256', // secondary text
  muted: '#8B968A', // tertiary text
  line: '#EAE5D6', // hairline border
  lineSoft: '#F1ECDF',

  // Tag accents
  medical: '#2E8B72',
  recreational: '#C77D33',
  science: '#3C7CA5',
  benefits: '#5C8A66',
  pride: '#C95C8A',
  strain: '#8A6FB0',

  // Status
  verified: '#2E8B72',
  like: '#E2554B',
  star: '#E2A24A',
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(22,50,31,0.45)',
} as const;

export const space = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  huge: 40,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 30,
  pill: 999,
} as const;

export const font = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extrabold: 'PlusJakartaSans_800ExtraBold',
} as const;

/**
 * Soft, layered shadows. RN 0.76+ and react-native-web both support the
 * `boxShadow` style string, so we use it everywhere for consistency. Typed as
 * `any` to stay friendly across RN type versions.
 */
export const shadow: Record<'sm' | 'card' | 'md' | 'lg' | 'glow', any> = {
  sm: { boxShadow: '0px 2px 6px rgba(26,42,31,0.06)' },
  card: { boxShadow: '0px 6px 18px rgba(26,42,31,0.07)' },
  md: { boxShadow: '0px 10px 24px rgba(26,42,31,0.10)' },
  lg: { boxShadow: '0px 16px 34px rgba(26,42,31,0.14)' },
  glow: { boxShadow: '0px 8px 22px rgba(199,125,51,0.35)' },
};

export const layout = {
  screenPad: 16,
  maxContentWidth: 720,
  tabBarHeight: 64,
  hairline: 1,
} as const;
