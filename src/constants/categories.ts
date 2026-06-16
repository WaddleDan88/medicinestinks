import { colors } from '@/constants/theme';
import type { FilterKey, PostType } from '@/data/types';

export type IconSet = 'ion' | 'mci';

export interface PostTypeConfig {
  key: PostType;
  label: string;
  short: string;
  iconSet: IconSet;
  icon: string;
  /** Accent colour for the tag/icon. */
  color: string;
  /** Soft background tint used behind the tag. */
  tint: string;
  description: string;
  /** Pride gets a celebratory gradient treatment. */
  gradient?: [string, string, ...string[]];
}

export const POST_TYPES: Record<PostType, PostTypeConfig> = {
  medical: {
    key: 'medical',
    label: 'Medical',
    short: 'Medical',
    iconSet: 'ion',
    icon: 'medkit',
    color: colors.medical,
    tint: '#DCEFE9',
    description: 'Relief, symptoms & patient experiences',
  },
  recreational: {
    key: 'recreational',
    label: 'Recreational',
    short: 'Rec',
    iconSet: 'ion',
    icon: 'sparkles',
    color: colors.recreational,
    tint: colors.terpene,
    description: 'Unwind, enjoy & share good times',
  },
  science: {
    key: 'science',
    label: 'Science',
    short: 'Science',
    iconSet: 'ion',
    icon: 'flask',
    color: colors.science,
    tint: '#DCEAF2',
    description: 'Studies, cannabinoids & evidence',
  },
  benefits: {
    key: 'benefits',
    label: 'Benefits',
    short: 'Benefits',
    iconSet: 'ion',
    icon: 'leaf',
    color: colors.benefits,
    tint: colors.mist,
    description: 'Wellness, lifestyle & everyday wins',
  },
  pride: {
    key: 'pride',
    label: 'Pride',
    short: 'Pride',
    iconSet: 'ion',
    icon: 'ribbon',
    color: colors.pride,
    tint: '#F6E1EA',
    description: 'Culture, legalization & advocacy',
    gradient: ['#C95C8A', '#C77D33', '#5C8A66'],
  },
  strain: {
    key: 'strain',
    label: 'Strain Review',
    short: 'Strain',
    iconSet: 'mci',
    icon: 'cannabis',
    color: colors.strain,
    tint: '#EBE5F4',
    description: 'Structured reviews with ratings',
  },
};

export const POST_TYPE_LIST: PostTypeConfig[] = [
  POST_TYPES.medical,
  POST_TYPES.recreational,
  POST_TYPES.strain,
  POST_TYPES.science,
  POST_TYPES.benefits,
  POST_TYPES.pride,
];

export interface FilterConfig {
  key: FilterKey;
  label: string;
  iconSet: IconSet;
  icon: string;
  color: string;
}

/** Feed filter chips — "All" first, then each post type. */
export const FILTERS: FilterConfig[] = [
  { key: 'all', label: 'All', iconSet: 'ion', icon: 'apps', color: colors.forest },
  ...POST_TYPE_LIST.map((t) => ({
    key: t.key as FilterKey,
    label: t.label,
    iconSet: t.iconSet,
    icon: t.icon,
    color: t.color,
  })),
];

export function getPostType(key: PostType): PostTypeConfig {
  return POST_TYPES[key];
}
