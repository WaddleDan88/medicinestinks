import { useCallback, useMemo, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryFilter } from '@/components/category-filter';
import { EmptyState } from '@/components/empty-state';
import { PostCard } from '@/components/post-card';
import { AgePill, ResponsibleUseBanner } from '@/components/responsible-use';
import { ScreenHeader } from '@/components/screen-header';
import { IconButton } from '@/components/ui/icon-button';
import { useApp } from '@/context/app-context';
import { colors, space } from '@/constants/theme';
import type { FilterKey, Post } from '@/data/types';

export default function HomeScreen() {
  const { posts } = useApp();
  const [filter, setFilter] = useState<FilterKey>('all');
  const [refreshing, setRefreshing] = useState(false);

  const data = useMemo(
    () => (filter === 'all' ? posts : posts.filter((p) => p.type === filter)),
    [posts, filter],
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Prototype: simulate a network refresh.
    setTimeout(() => setRefreshing(false), 900);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: Post }) => (
      <View style={styles.cardWrap}>
        <PostCard post={item} />
      </View>
    ),
    [],
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        brand
        right={
          <>
            <AgePill />
            <IconButton name="notifications-outline" color={colors.ink} diameter={38} size={22} />
          </>
        }
      />
      <FlatList
        data={data}
        keyExtractor={(p) => p.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.filterWrap}>
            <CategoryFilter value={filter} onChange={setFilter} />
          </View>
        }
        ItemSeparatorComponent={() => <View style={{ height: space.md }} />}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.forest}
            colors={[colors.forest]}
          />
        }
        ListEmptyComponent={
          <EmptyState
            icon="leaf-outline"
            title="Nothing here yet"
            subtitle="No posts match this filter. Try another category or be the first to share."
          />
        }
        ListFooterComponent={
          data.length > 0 ? (
            <View style={styles.footer}>
              <ResponsibleUseBanner />
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  list: { paddingBottom: space.xxl },
  filterWrap: { marginBottom: space.sm },
  cardWrap: { paddingHorizontal: space.md },
  footer: { paddingHorizontal: space.md, paddingTop: space.lg },
});
