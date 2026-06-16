import { Ionicons } from '@expo/vector-icons';
import { Pressable, Share, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { countComments, useApp } from '@/context/app-context';
import { colors, space } from '@/constants/theme';
import type { Post } from '@/data/types';
import { formatCount } from '@/utils/format';

interface EngagementBarProps {
  post: Post;
  onCommentPress?: () => void;
}

function Action({
  icon,
  count,
  active,
  activeColor = colors.ink,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  count?: number;
  active?: boolean;
  activeColor?: string;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [styles.action, pressed && { opacity: 0.55 }]}>
      <Ionicons name={icon} size={23} color={active ? activeColor : colors.inkSoft} />
      {count !== undefined && count > 0 ? (
        <AppText variant="label" color={active ? activeColor : colors.inkSoft} style={styles.count}>
          {formatCount(count)}
        </AppText>
      ) : null}
    </Pressable>
  );
}

export function EngagementBar({ post, onCommentPress }: EngagementBarProps) {
  const { toggleLike, toggleSave } = useApp();

  const share = async () => {
    try {
      await Share.share({
        message: `${post.caption}\n\nShared from Canna — a cannabis community for education & culture.`,
      });
    } catch {
      // sharing unavailable (e.g. some web contexts) — ignore
    }
  };

  return (
    <View style={styles.bar}>
      <View style={styles.group}>
        <Action
          icon={post.liked ? 'heart' : 'heart-outline'}
          count={post.likes}
          active={post.liked}
          activeColor={colors.like}
          onPress={() => toggleLike(post.id)}
        />
        <Action
          icon="chatbubble-outline"
          count={countComments(post.comments)}
          onPress={onCommentPress}
        />
        <Action icon="paper-plane-outline" onPress={share} />
      </View>
      <Action
        icon={post.saved ? 'bookmark' : 'bookmark-outline'}
        active={post.saved}
        activeColor={colors.forest}
        onPress={() => toggleSave(post.id)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  group: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  action: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  count: { fontSize: 13 },
});
