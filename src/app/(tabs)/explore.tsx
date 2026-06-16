import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { ScreenHeader } from '@/components/screen-header';
import { SectionHeader } from '@/components/section-header';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Chip } from '@/components/ui/chip';
import { StarRating } from '@/components/ui/star-rating';
import { TypeTag } from '@/components/ui/tag';
import { VerifiedInfoBadge } from '@/components/ui/verified-badge';
import { useApp } from '@/context/app-context';
import { colors, radius, shadow, space } from '@/constants/theme';
import { getUser } from '@/data/mockData';
import type { Post } from '@/data/types';

function PostTile({ post, onOpen }: { post: Post; onOpen: (id: string) => void }) {
  return (
    <Pressable style={styles.tile} onPress={() => onOpen(post.id)}>
      <View style={styles.tileInner}>
        <Image source={post.image} style={styles.tileImg} contentFit="cover" transition={250} />
        <View style={styles.tileTag}>
          <TypeTag type={post.type} size="sm" />
        </View>
        {post.type === 'strain' && post.strain ? (
          <View style={styles.tileRating}>
            <Ionicons name="star" size={11} color={colors.star} />
            <AppText variant="label" color={colors.white} style={{ fontSize: 11 }}>
              {post.strain.rating.toFixed(1)}
            </AppText>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

function StrainFeaturedCard({ post, onOpen }: { post: Post; onOpen: (id: string) => void }) {
  if (!post.strain) return null;
  const author = getUser(post.userId);
  return (
    <Pressable onPress={() => onOpen(post.id)} style={{ width: 172 }}>
      <Card style={styles.featuredCard}>
        <Image source={post.image} style={styles.featuredImg} contentFit="cover" transition={250} />
        <View style={styles.featuredBody}>
          <AppText variant="h3" style={{ fontSize: 15 }} numberOfLines={1}>
            {post.strain.name}
          </AppText>
          <AppText variant="caption" color={colors.muted}>
            {post.strain.kind}
          </AppText>
          <StarRating rating={post.strain.rating} size={13} showValue />
          <View style={styles.featuredAuthor}>
            <Avatar uri={author.avatar} size={18} />
            <AppText variant="caption" color={colors.inkSoft} numberOfLines={1}>
              {author.name}
            </AppText>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

function ScienceCard({ post, onOpen }: { post: Post; onOpen: (id: string) => void }) {
  const author = getUser(post.userId);
  return (
    <Pressable
      onPress={() => onOpen(post.id)}
      style={({ pressed }) => [styles.sciRow, pressed && { opacity: 0.75 }]}>
      <Image source={post.image} style={styles.sciThumb} contentFit="cover" />
      <View style={{ flex: 1, gap: 5 }}>
        {post.verified ? <VerifiedInfoBadge /> : null}
        <AppText variant="bodyStrong" style={{ fontSize: 14 }} numberOfLines={2}>
          {post.caption}
        </AppText>
        <AppText variant="caption" color={colors.muted}>
          {author.name}
        </AppText>
      </View>
    </Pressable>
  );
}

export default function ExploreScreen() {
  const router = useRouter();
  const { posts } = useApp();
  const [query, setQuery] = useState('');

  const openPost = (id: string) => router.push({ pathname: '/post/[id]', params: { id } });

  const trending = useMemo(() => {
    const counts: Record<string, number> = {};
    posts.forEach((p) => p.tags?.forEach((t) => (counts[t] = (counts[t] ?? 0) + 1)));
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([t]) => t)
      .slice(0, 8);
  }, [posts]);

  const featuredStrains = useMemo(() => posts.filter((p) => p.type === 'strain'), [posts]);
  const sciencePosts = useMemo(() => posts.filter((p) => p.type === 'science'), [posts]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return posts.filter((p) => {
      const author = getUser(p.userId);
      return (
        p.caption.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q)) ||
        p.strain?.name.toLowerCase().includes(q) ||
        author.name.toLowerCase().includes(q) ||
        author.handle.toLowerCase().includes(q)
      );
    });
  }, [query, posts]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Explore" subtitle="Strains, science & community" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}>
        {/* Search */}
        <View style={styles.searchWrap}>
          <Ionicons name="search" size={18} color={colors.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search strains, tags, people…"
            placeholderTextColor={colors.muted}
            style={styles.searchInput}
            returnKeyType="search"
          />
          {query.length > 0 ? (
            <Pressable onPress={() => setQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={colors.muted} />
            </Pressable>
          ) : null}
        </View>

        {results ? (
          <View style={{ gap: space.md }}>
            <SectionHeader title={`Results (${results.length})`} />
            {results.length > 0 ? (
              <View style={styles.grid}>
                {results.map((p) => (
                  <PostTile key={p.id} post={p} onOpen={openPost} />
                ))}
              </View>
            ) : (
              <EmptyState
                icon="search-outline"
                title="No matches"
                subtitle={`Nothing found for “${query.trim()}”. Try a different strain, tag or name.`}
              />
            )}
          </View>
        ) : (
          <View style={{ gap: space.xl }}>
            {/* Trending */}
            <View style={{ gap: space.sm }}>
              <SectionHeader title="Trending" subtitle="What the community is talking about" />
              <View style={styles.trendingWrap}>
                {trending.map((tag) => (
                  <Chip key={tag} label={`#${tag}`} onPress={() => setQuery(tag)} />
                ))}
              </View>
            </View>

            {/* Featured strain reviews */}
            <View style={{ gap: space.sm }}>
              <SectionHeader title="Featured strain reviews" subtitle="Top-rated, structured reviews" />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: space.md, gap: space.sm }}>
                {featuredStrains.map((p) => (
                  <StrainFeaturedCard key={p.id} post={p} onOpen={openPost} />
                ))}
              </ScrollView>
            </View>

            {/* Verified science */}
            <View style={{ gap: space.sm }}>
              <SectionHeader title="Verified science" subtitle="Sourced, evidence-based posts" />
              <View style={{ paddingHorizontal: space.md, gap: space.sm }}>
                {sciencePosts.map((p) => (
                  <ScienceCard key={p.id} post={p} onOpen={openPost} />
                ))}
              </View>
            </View>

            {/* From the community */}
            <View style={{ gap: space.sm }}>
              <SectionHeader title="From the community" />
              <View style={styles.grid}>
                {posts.map((p) => (
                  <PostTile key={p.id} post={p} onOpen={openPost} />
                ))}
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  content: { paddingBottom: space.xxl, gap: space.lg },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    marginHorizontal: space.md,
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    ...shadow.sm,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 15,
    color: colors.ink,
    padding: 0,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: space.md - 4 },
  tile: { width: '50%', padding: 4 },
  tileInner: {
    aspectRatio: 1,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.mist,
  },
  tileImg: { width: '100%', height: '100%' },
  tileTag: { position: 'absolute', left: 8, top: 8 },
  tileRating: {
    position: 'absolute',
    right: 8,
    top: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: colors.overlay,
    paddingVertical: 3,
    paddingHorizontal: 7,
    borderRadius: radius.pill,
  },
  featuredCard: { overflow: 'hidden', padding: 0 },
  featuredImg: { width: '100%', aspectRatio: 1.1, backgroundColor: colors.mist },
  featuredBody: { padding: space.sm, gap: 3 },
  featuredAuthor: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  sciRow: {
    flexDirection: 'row',
    gap: space.sm,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.lineSoft,
    padding: space.sm,
    ...shadow.sm,
  },
  sciThumb: { width: 70, height: 70, borderRadius: radius.md, backgroundColor: colors.mist },
  trendingWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: space.md },
});
