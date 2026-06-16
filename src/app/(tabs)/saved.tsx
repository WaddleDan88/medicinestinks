import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { PostCard } from '@/components/post-card';
import { ScreenHeader } from '@/components/screen-header';
import { useApp } from '@/context/app-context';
import { colors, space } from '@/constants/theme';

export default function SavedScreen() {
  const { savedPosts } = useApp();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title="Saved"
        subtitle={
          savedPosts.length
            ? `${savedPosts.length} saved post${savedPosts.length > 1 ? 's' : ''}`
            : 'Your bookmarked posts'
        }
      />
      <FlatList
        data={savedPosts}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <PostCard post={item} />
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: space.md }} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="bookmark-outline"
            title="Nothing saved yet"
            subtitle="Tap the bookmark on any post to keep it here for later."
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  list: { paddingTop: space.sm, paddingBottom: space.xxl },
  cardWrap: { paddingHorizontal: space.md },
});
