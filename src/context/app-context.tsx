import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { CURRENT_USER_ID, POSTS, getUser } from '@/data/mockData';
import type { Comment, Post, PostType, Source, StrainInfo } from '@/data/types';

/** Count top-level comments plus nested replies. */
export function countComments(comments: Comment[]): number {
  return comments.reduce((sum, comment) => sum + 1 + (comment.replies?.length ?? 0), 0);
}

export interface NewPostInput {
  type: PostType;
  caption: string;
  image?: string;
  tags?: string[];
  strain?: StrainInfo;
  sources?: Source[];
  verified?: boolean;
}

interface AppContextValue {
  posts: Post[];
  currentUser: ReturnType<typeof getUser>;
  toggleLike: (postId: string) => void;
  toggleSave: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  addPost: (input: NewPostInput) => string;
  getPost: (postId: string) => Post | undefined;
  postsByUser: (userId: string) => Post[];
  savedPosts: Post[];
  isFollowing: (userId: string) => boolean;
  toggleFollow: (userId: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

/** Seed a little engagement state so the prototype feels alive on first launch. */
const INITIAL_LIKED = new Set(['p1', 'p4']);
const INITIAL_SAVED = new Set(['p3', 'p9', 'p1']);

function seedPosts(): Post[] {
  return POSTS.map((p) => ({
    ...p,
    liked: INITIAL_LIKED.has(p.id),
    saved: INITIAL_SAVED.has(p.id),
  }));
}

let idCounter = 1000;
const nextId = (prefix: string) => `${prefix}${++idCounter}`;

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(seedPosts);
  const [following, setFollowing] = useState<Set<string>>(() => new Set(['u3', 'u6']));

  const currentUser = useMemo(() => getUser(CURRENT_USER_ID), []);

  const toggleLike = useCallback((postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) }
          : p,
      ),
    );
  }, []);

  const toggleSave = useCallback((postId: string) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, saved: !p.saved } : p)));
  }, []);

  const addComment = useCallback(
    (postId: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const comment: Comment = {
        id: nextId('c'),
        userId: CURRENT_USER_ID,
        text: trimmed,
        createdAt: new Date().toISOString(),
        likes: 0,
      };
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, comments: [...p.comments, comment] } : p)),
      );
    },
    [],
  );

  const addPost = useCallback((input: NewPostInput) => {
    const id = nextId('p');
    const post: Post = {
      id,
      userId: CURRENT_USER_ID,
      type: input.type,
      image: input.image,
      caption: input.caption.trim(),
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: [],
      tags: input.tags,
      strain: input.strain,
      sources: input.sources,
      verified: input.verified,
      liked: false,
      saved: false,
    };
    setPosts((prev) => [post, ...prev]);
    return id;
  }, []);

  const getPost = useCallback((postId: string) => posts.find((p) => p.id === postId), [posts]);

  const postsByUser = useCallback(
    (userId: string) => posts.filter((p) => p.userId === userId),
    [posts],
  );

  const savedPosts = useMemo(() => posts.filter((p) => p.saved), [posts]);

  const isFollowing = useCallback((userId: string) => following.has(userId), [following]);

  const toggleFollow = useCallback((userId: string) => {
    setFollowing((prev) => {
      const next = new Set(prev);
      if (next.has(userId)) next.delete(userId);
      else next.add(userId);
      return next;
    });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      posts,
      currentUser,
      toggleLike,
      toggleSave,
      addComment,
      addPost,
      getPost,
      postsByUser,
      savedPosts,
      isFollowing,
      toggleFollow,
    }),
    [
      posts,
      currentUser,
      toggleLike,
      toggleSave,
      addComment,
      addPost,
      getPost,
      postsByUser,
      savedPosts,
      isFollowing,
      toggleFollow,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within an AppProvider');
  return ctx;
}
