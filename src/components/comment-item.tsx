import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { VerifiedTick } from '@/components/ui/verified-badge';
import { colors, space } from '@/constants/theme';
import { getUser } from '@/data/mockData';
import type { Comment } from '@/data/types';
import { formatCount, timeAgo } from '@/utils/format';

function CommentRow({ comment, size = 34 }: { comment: Comment; size?: number }) {
  const user = getUser(comment.userId);
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.row}>
      <Avatar uri={user.avatar} size={size} />
      <View style={{ flex: 1 }}>
        <View style={styles.head}>
          <AppText variant="title" style={{ fontSize: 14 }}>
            {user.name}
          </AppText>
          {user.verified ? <VerifiedTick size={12} /> : null}
          <AppText variant="caption" color={colors.muted}>
            · {timeAgo(comment.createdAt)}
          </AppText>
        </View>
        <AppText variant="body" style={{ fontSize: 14, marginTop: 2 }}>
          {comment.text}
        </AppText>
        <View style={styles.actions}>
          <Pressable onPress={() => setLiked((l) => !l)} hitSlop={6} style={styles.likeBtn}>
            <Ionicons
              name={liked ? 'heart' : 'heart-outline'}
              size={14}
              color={liked ? colors.like : colors.muted}
            />
            <AppText variant="tiny" color={liked ? colors.like : colors.muted}>
              {formatCount(comment.likes + (liked ? 1 : 0))}
            </AppText>
          </Pressable>
          <AppText variant="tiny" color={colors.muted}>
            Reply
          </AppText>
        </View>
      </View>
    </View>
  );
}

export function CommentItem({ comment }: { comment: Comment }) {
  return (
    <View>
      <CommentRow comment={comment} />
      {comment.replies && comment.replies.length > 0 ? (
        <View style={styles.replies}>
          {comment.replies.map((reply) => (
            <CommentRow key={reply.id} comment={reply} size={28} />
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space.sm, paddingVertical: space.sm },
  head: { flexDirection: 'row', alignItems: 'center', gap: 5, flexWrap: 'wrap' },
  actions: { flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: 6 },
  likeBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  replies: {
    marginLeft: 30,
    paddingLeft: space.sm,
    borderLeftWidth: 1,
    borderLeftColor: colors.line,
  },
});
