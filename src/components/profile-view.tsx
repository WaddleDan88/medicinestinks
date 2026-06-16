import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ResponsibleUseBanner } from '@/components/responsible-use';
import { StarRating } from '@/components/ui/star-rating';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { VerifiedTick } from '@/components/ui/verified-badge';
import { getPostType } from '@/constants/categories';
import { useApp } from '@/context/app-context';
import { colors, radius, shadow, space } from '@/constants/theme';
import { getUser } from '@/data/mockData';
import type { Post } from '@/data/types';
import { formatCount } from '@/utils/format';

type Segment = 'posts' | 'reviews' | 'about';

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <View style={styles.stat}>
      <AppText variant="h2" style={{ fontSize: 19 }}>
        {formatCount(value)}
      </AppText>
      <AppText variant="tiny" color={colors.muted} style={{ fontSize: 11 }}>
        {label}
      </AppText>
    </View>
  );
}

function Badge({ label }: { label: string }) {
  return (
    <View style={styles.badge}>
      <Ionicons name="leaf" size={12} color={colors.leaf} />
      <AppText variant="label" color={colors.pine} style={{ fontSize: 12 }}>
        {label}
      </AppText>
    </View>
  );
}

function PostGrid({ posts, onOpen }: { posts: Post[]; onOpen: (id: string) => void }) {
  return (
    <View style={styles.grid}>
      {posts.map((post) => {
        const cfg = getPostType(post.type);
        return (
          <Pressable key={post.id} style={styles.gridItem} onPress={() => onOpen(post.id)}>
            <View style={styles.gridInner}>
              <Image source={post.image} style={styles.gridImage} contentFit="cover" />
              <View style={[styles.gridIcon, { backgroundColor: colors.overlay }]}>
                <Ionicons name={cfg.iconSet === 'ion' ? (cfg.icon as any) : 'leaf'} size={12} color={colors.white} />
              </View>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

function ReviewRow({ post, onOpen }: { post: Post; onOpen: (id: string) => void }) {
  if (!post.strain) return null;
  return (
    <Pressable
      style={({ pressed }) => [styles.reviewRow, pressed && { opacity: 0.7 }]}
      onPress={() => onOpen(post.id)}>
      <Image source={post.image} style={styles.reviewThumb} contentFit="cover" />
      <View style={{ flex: 1, gap: 4 }}>
        <AppText variant="h3" style={{ fontSize: 15 }} numberOfLines={1}>
          {post.strain.name}
        </AppText>
        <AppText variant="caption" color={colors.muted}>
          {post.strain.kind}
        </AppText>
        <StarRating rating={post.strain.rating} size={13} showValue />
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.muted} />
    </Pressable>
  );
}

export function ProfileView({ userId }: { userId: string }) {
  const router = useRouter();
  const { postsByUser, currentUser, isFollowing, toggleFollow } = useApp();
  const [segment, setSegment] = useState<Segment>('posts');

  const user = getUser(userId);
  const isSelf = userId === currentUser.id;
  const posts = postsByUser(userId);
  const reviews = useMemo(() => posts.filter((p) => p.type === 'strain'), [posts]);
  const following = isFollowing(userId);

  const openPost = (id: string) =>
    router.push({ pathname: '/post/[id]', params: { id } });

  return (
    <View style={{ gap: space.md }}>
      {/* Header */}
      <View style={styles.headerCard}>
        <View style={styles.topRow}>
          <Avatar uri={user.avatar} size={84} ring ringColor={colors.mist} />
          <View style={styles.statsRow}>
            <Stat value={posts.length} label="Posts" />
            <Stat value={user.followers} label="Followers" />
            <Stat value={user.following} label="Following" />
          </View>
        </View>

        <View style={styles.nameBlock}>
          <View style={styles.nameRow}>
            <AppText variant="h2" style={{ fontSize: 19 }}>
              {user.name}
            </AppText>
            {user.verified ? <VerifiedTick size={16} /> : null}
            <View style={styles.agePill}>
              <AppText variant="tiny" color={colors.forest} style={{ fontSize: 10.5 }}>
                {user.badges?.includes('Medical patient') ? '21+ · Patient' : '21+'}
              </AppText>
            </View>
          </View>
          <AppText variant="caption" color={colors.muted}>
            @{user.handle}
          </AppText>
          <AppText variant="body" style={{ fontSize: 14, marginTop: 6 }}>
            {user.bio}
          </AppText>
          {user.location ? (
            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={13} color={colors.muted} />
              <AppText variant="caption" color={colors.muted}>
                {user.location}
              </AppText>
            </View>
          ) : null}
          {user.badges && user.badges.length > 0 ? (
            <View style={styles.badgeRow}>
              {user.badges.map((b) => (
                <Badge key={b} label={b} />
              ))}
            </View>
          ) : null}
        </View>

        <View style={styles.actionRow}>
          {isSelf ? (
            <>
              <Pressable style={[styles.btn, styles.btnOutline, { flex: 1 }]}>
                <Ionicons name="create-outline" size={16} color={colors.ink} />
                <AppText variant="label">Edit profile</AppText>
              </Pressable>
              <Pressable style={[styles.btn, styles.btnOutline, { flex: 1 }]}>
                <Ionicons name="share-social-outline" size={16} color={colors.ink} />
                <AppText variant="label">Share</AppText>
              </Pressable>
            </>
          ) : (
            <>
              <Pressable
                onPress={() => toggleFollow(userId)}
                style={[styles.btn, following ? styles.btnOutline : styles.btnFilled, { flex: 1 }]}>
                <Ionicons
                  name={following ? 'checkmark' : 'add'}
                  size={16}
                  color={following ? colors.ink : colors.white}
                />
                <AppText variant="label" color={following ? colors.ink : colors.white}>
                  {following ? 'Following' : 'Follow'}
                </AppText>
              </Pressable>
              <Pressable style={[styles.btn, styles.btnOutline]}>
                <Ionicons name="chatbubble-outline" size={16} color={colors.ink} />
              </Pressable>
            </>
          )}
        </View>
      </View>

      {/* Segmented control */}
      <View style={styles.segment}>
        {(['posts', 'reviews', 'about'] as Segment[]).map((seg) => {
          const active = segment === seg;
          const label = seg === 'posts' ? 'Posts' : seg === 'reviews' ? 'Reviews' : 'About';
          return (
            <Pressable
              key={seg}
              onPress={() => setSegment(seg)}
              style={[styles.segBtn, active && styles.segBtnActive]}>
              <AppText variant="label" color={active ? colors.forest : colors.muted}>
                {label}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      {/* Segment content */}
      <View style={{ paddingHorizontal: space.md, gap: space.sm }}>
        {segment === 'posts' ? (
          posts.length > 0 ? (
            <PostGrid posts={posts} onOpen={openPost} />
          ) : (
            <AppText variant="body" color={colors.muted} align="center" style={{ paddingVertical: space.xl }}>
              No posts yet.
            </AppText>
          )
        ) : null}

        {segment === 'reviews' ? (
          reviews.length > 0 ? (
            <View style={{ gap: space.sm }}>
              {reviews.map((p) => (
                <ReviewRow key={p.id} post={p} onOpen={openPost} />
              ))}
            </View>
          ) : (
            <AppText variant="body" color={colors.muted} align="center" style={{ paddingVertical: space.xl }}>
              No strain reviews yet.
            </AppText>
          )
        ) : null}

        {segment === 'about' ? (
          <View style={{ gap: space.md }}>
            <View style={styles.aboutCard}>
              <AppText variant="h3" style={{ fontSize: 15 }}>
                About
              </AppText>
              <AppText variant="body" style={{ fontSize: 14 }}>
                {user.bio}
              </AppText>
              <View style={styles.locationRow}>
                <Ionicons name="calendar-outline" size={14} color={colors.muted} />
                <AppText variant="caption" color={colors.muted}>
                  Member since 2023
                </AppText>
              </View>
            </View>
            <ResponsibleUseBanner />
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    backgroundColor: colors.card,
    marginHorizontal: space.md,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.lineSoft,
    padding: space.md,
    gap: space.md,
    ...shadow.card,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  statsRow: { flexDirection: 'row', flex: 1, justifyContent: 'space-around' },
  stat: { alignItems: 'center', gap: 2 },
  nameBlock: { gap: 2 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  agePill: {
    backgroundColor: colors.mist,
    borderWidth: 1,
    borderColor: colors.sageSoft,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: radius.pill,
  },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.mist,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
  },
  actionRow: { flexDirection: 'row', gap: space.sm },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: space.md,
    borderRadius: radius.md,
  },
  btnOutline: { borderWidth: 1, borderColor: colors.line, backgroundColor: colors.card },
  btnFilled: { backgroundColor: colors.forest },
  segment: {
    flexDirection: 'row',
    marginHorizontal: space.md,
    backgroundColor: colors.mist,
    borderRadius: radius.pill,
    padding: 4,
  },
  segBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: radius.pill },
  segBtnActive: { backgroundColor: colors.card, ...shadow.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -3 },
  gridItem: { width: '33.333%', padding: 3 },
  gridInner: {
    aspectRatio: 1,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.mist,
  },
  gridImage: { width: '100%', height: '100%' },
  gridIcon: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.lineSoft,
    padding: space.sm,
    ...shadow.sm,
  },
  reviewThumb: { width: 60, height: 60, borderRadius: radius.md, backgroundColor: colors.mist },
  aboutCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.lineSoft,
    padding: space.md,
    gap: space.sm,
    ...shadow.sm,
  },
});
