import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { CommentItem } from '@/components/comment-item';
import { EmptyState } from '@/components/empty-state';
import { EngagementBar } from '@/components/engagement-bar';
import { ScienceSources } from '@/components/science-sources';
import { ScreenHeader } from '@/components/screen-header';
import { StrainDetails } from '@/components/strain-details';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { IconButton } from '@/components/ui/icon-button';
import { TypeTag } from '@/components/ui/tag';
import { VerifiedInfoBadge, VerifiedTick } from '@/components/ui/verified-badge';
import { countComments, useApp } from '@/context/app-context';
import { colors, radius, space } from '@/constants/theme';
import { getUser } from '@/data/mockData';
import { timeAgo } from '@/utils/format';

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { getPost, addComment, currentUser } = useApp();
  const inputRef = useRef<TextInput>(null);
  const [text, setText] = useState('');

  const post = getPost(id);

  const back = (
    <IconButton name="chevron-back" onPress={() => router.back()} color={colors.ink} diameter={36} />
  );

  if (!post) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScreenHeader title="Post" border left={back} />
        <EmptyState
          icon="leaf-outline"
          title="Post not found"
          subtitle="This post may have been removed."
        />
      </SafeAreaView>
    );
  }

  const author = getUser(post.userId);

  const send = () => {
    if (!text.trim()) return;
    addComment(post.id, text);
    setText('');
  };

  const header = (
    <View>
      <Pressable
        style={styles.authorRow}
        onPress={() => router.push({ pathname: '/user/[id]', params: { id: post.userId } })}>
        <Avatar uri={author.avatar} size={46} />
        <View style={{ flex: 1 }}>
          <View style={styles.nameRow}>
            <AppText variant="h3" style={{ fontSize: 16 }}>
              {author.name}
            </AppText>
            {author.verified ? <VerifiedTick size={15} /> : null}
          </View>
          <AppText variant="caption" color={colors.muted}>
            @{author.handle} · {timeAgo(post.createdAt)}
            {post.location ? ` · ${post.location}` : ''}
          </AppText>
        </View>
        <TypeTag type={post.type} />
      </Pressable>

      {post.image ? (
        <Image source={post.image} style={styles.image} contentFit="cover" transition={300} />
      ) : null}

      <View style={styles.body}>
        {post.type === 'science' && post.verified ? <VerifiedInfoBadge /> : null}
        <AppText variant="body">{post.caption}</AppText>
        {post.type === 'strain' && post.strain ? <StrainDetails strain={post.strain} /> : null}
        {post.type === 'science' && post.sources ? <ScienceSources sources={post.sources} /> : null}
        {post.tags && post.tags.length > 0 ? (
          <View style={styles.tagRow}>
            {post.tags.map((t) => (
              <AppText key={t} variant="label" color={colors.forest} style={{ fontSize: 13 }}>
                #{t}
              </AppText>
            ))}
          </View>
        ) : null}
        <EngagementBar post={post} onCommentPress={() => inputRef.current?.focus()} />
      </View>

      <View style={styles.commentsHeader}>
        <AppText variant="h3" style={{ fontSize: 16 }}>
          Comments
        </AppText>
        <View style={styles.countPill}>
          <AppText variant="label" color={colors.inkSoft} style={{ fontSize: 12 }}>
            {countComments(post.comments)}
          </AppText>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Post" border left={back} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}>
        <FlatList
          data={post.comments}
          keyExtractor={(c) => c.id}
          renderItem={({ item }) => (
            <View style={styles.commentWrap}>
              <CommentItem comment={item} />
            </View>
          )}
          ListHeaderComponent={header}
          ListEmptyComponent={
            <AppText variant="body" color={colors.muted} align="center" style={styles.noComments}>
              No comments yet. Start the conversation 🌿
            </AppText>
          }
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />

        <View style={[styles.inputBar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
          <Avatar uri={currentUser.avatar} size={32} />
          <TextInput
            ref={inputRef}
            value={text}
            onChangeText={setText}
            placeholder="Add a comment…"
            placeholderTextColor={colors.muted}
            style={styles.commentInput}
            multiline
          />
          <Pressable
            onPress={send}
            disabled={!text.trim()}
            style={[styles.sendBtn, !text.trim() && { opacity: 0.4 }]}>
            <Ionicons name="arrow-up" size={20} color={colors.white} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  list: { paddingBottom: space.lg },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
  },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  image: { width: '100%', aspectRatio: 1, backgroundColor: colors.mist },
  body: { paddingHorizontal: space.md, paddingVertical: space.md, gap: space.sm },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  commentsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: space.md,
    paddingTop: space.sm,
    paddingBottom: space.xs,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  countPill: {
    backgroundColor: colors.mist,
    paddingVertical: 2,
    paddingHorizontal: 9,
    borderRadius: radius.pill,
  },
  commentWrap: { paddingHorizontal: space.md },
  noComments: { paddingVertical: space.huge, paddingHorizontal: space.lg },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingHorizontal: space.md,
    paddingTop: space.sm,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.card,
  },
  commentInput: {
    flex: 1,
    maxHeight: 100,
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 15,
    color: colors.ink,
    paddingVertical: Platform.OS === 'ios' ? 8 : 4,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.forest,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
