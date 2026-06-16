import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { EngagementBar } from '@/components/engagement-bar';
import { ScienceSources } from '@/components/science-sources';
import { StrainDetails } from '@/components/strain-details';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { TypeTag } from '@/components/ui/tag';
import { VerifiedInfoBadge, VerifiedTick } from '@/components/ui/verified-badge';
import { getPostType } from '@/constants/categories';
import { colors, radius, shadow, space } from '@/constants/theme';
import { getUser } from '@/data/mockData';
import type { Post } from '@/data/types';
import { timeAgo } from '@/utils/format';

export function PostCard({ post }: { post: Post }) {
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  const author = getUser(post.userId);
  const cfg = getPostType(post.type);
  const isLong = post.caption.length > 140;

  const openPost = () => router.push({ pathname: '/post/[id]', params: { id: post.id } });
  const openAuthor = () =>
    router.push({ pathname: '/user/[id]', params: { id: post.userId } });

  return (
    <View style={styles.card}>
      {cfg.gradient ? (
        <LinearGradient
          colors={cfg.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.prideStrip}
        />
      ) : null}

      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.authorRow} onPress={openAuthor} hitSlop={4}>
          <Avatar uri={author.avatar} size={42} />
          <View style={{ flex: 1 }}>
            <View style={styles.nameRow}>
              <AppText variant="title" numberOfLines={1}>
                {author.name}
              </AppText>
              {author.verified ? <VerifiedTick size={14} /> : null}
            </View>
            <AppText variant="caption" color={colors.muted}>
              @{author.handle} · {timeAgo(post.createdAt)}
              {post.location ? ` · ${post.location}` : ''}
            </AppText>
          </View>
        </Pressable>
        <TypeTag type={post.type} />
      </View>

      {/* Image */}
      {post.image ? (
        <Pressable onPress={openPost}>
          <View style={styles.imageWrap}>
            <Image source={post.image} style={styles.image} contentFit="cover" transition={300} />
            {post.type === 'strain' && post.strain ? (
              <View style={styles.ratingOverlay}>
                <Ionicons name="star" size={13} color={colors.star} />
                <AppText variant="label" color={colors.white} style={{ fontSize: 12.5 }}>
                  {post.strain.rating.toFixed(1)}
                </AppText>
              </View>
            ) : null}
          </View>
        </Pressable>
      ) : null}

      {/* Body */}
      <View style={styles.body}>
        {post.type === 'science' && post.verified ? <VerifiedInfoBadge /> : null}

        <Pressable onPress={() => isLong && setExpanded((e) => !e)}>
          <AppText variant="body" numberOfLines={expanded ? undefined : 3}>
            {post.caption}
          </AppText>
        </Pressable>
        {isLong ? (
          <Pressable onPress={() => setExpanded((e) => !e)} hitSlop={6}>
            <AppText variant="label" color={colors.muted}>
              {expanded ? 'Show less' : 'Read more'}
            </AppText>
          </Pressable>
        ) : null}

        {post.type === 'strain' && post.strain ? <StrainDetails strain={post.strain} /> : null}
        {post.type === 'science' && post.sources ? (
          <ScienceSources sources={post.sources} />
        ) : null}

        {post.tags && post.tags.length > 0 ? (
          <View style={styles.tagRow}>
            {post.tags.map((tag) => (
              <AppText key={tag} variant="label" color={colors.forest} style={{ fontSize: 13 }}>
                #{tag}
              </AppText>
            ))}
          </View>
        ) : null}

        <EngagementBar post={post} onCommentPress={openPost} />

        {post.comments.length > 0 ? (
          <Pressable onPress={openPost} style={{ gap: 3 }}>
            <AppText variant="caption" color={colors.muted}>
              View all {post.comments.length} comment{post.comments.length > 1 ? 's' : ''}
            </AppText>
            <AppText variant="body" numberOfLines={1} style={{ fontSize: 14 }}>
              <AppText variant="bodyStrong" style={{ fontSize: 14 }}>
                {getUser(post.comments[0].userId).handle}{' '}
              </AppText>
              {post.comments[0].text}
            </AppText>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.lineSoft,
    overflow: 'hidden',
    ...shadow.card,
  },
  prideStrip: { height: 4, width: '100%' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space.md,
    paddingTop: space.md,
    paddingBottom: space.sm,
    gap: space.sm,
  },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  imageWrap: { width: '100%', aspectRatio: 1, backgroundColor: colors.mist },
  image: { width: '100%', height: '100%' },
  ratingOverlay: {
    position: 'absolute',
    top: space.sm,
    right: space.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.overlay,
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: radius.pill,
  },
  body: { paddingHorizontal: space.md, paddingVertical: space.md, gap: space.sm },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});
