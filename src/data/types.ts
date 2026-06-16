export type PostType =
  | 'medical'
  | 'recreational'
  | 'science'
  | 'benefits'
  | 'pride'
  | 'strain';

/** 'all' is only used by the feed filter, never stored on a post. */
export type FilterKey = 'all' | PostType;

export type StrainKind = 'Indica' | 'Sativa' | 'Hybrid';

export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  location?: string;
  followers: number;
  following: number;
  verified?: boolean;
  /** Self-reported community badges, e.g. "Medical patient", "Advocate". */
  badges?: string[];
}

export interface Source {
  title: string;
  publisher: string;
  url: string;
}

export interface StrainInfo {
  name: string;
  kind: StrainKind;
  thc?: string;
  cbd?: string;
  effects: string[];
  flavors?: string[];
  rating: number; // 0–5, supports halves
}

export interface Comment {
  id: string;
  userId: string;
  text: string;
  createdAt: string; // ISO
  likes: number;
  replies?: Comment[];
}

export interface Post {
  id: string;
  userId: string;
  type: PostType;
  image?: string;
  caption: string;
  createdAt: string; // ISO
  likes: number;
  comments: Comment[];
  tags?: string[];
  location?: string;

  // Type-specific extras
  strain?: StrainInfo; // strain reviews
  sources?: Source[]; // science posts
  verified?: boolean; // "verified info" badge (science)

  // Local engagement state (mutated in-memory by the app context)
  liked?: boolean;
  saved?: boolean;
}
