import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { colors, radius, space } from '@/constants/theme';
import type { Source } from '@/data/types';

export function ScienceSources({ sources }: { sources: Source[] }) {
  const open = (url: string) => {
    WebBrowser.openBrowserAsync(url).catch(() => {});
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="document-text-outline" size={14} color={colors.science} />
        <AppText variant="tiny" color={colors.science} style={styles.headerText}>
          CITED SOURCES
        </AppText>
      </View>
      {sources.map((source, i) => (
        <Pressable
          key={source.url}
          onPress={() => open(source.url)}
          style={({ pressed }) => [
            styles.row,
            i < sources.length - 1 && styles.rowBorder,
            pressed && { opacity: 0.6 },
          ]}>
          <View style={{ flex: 1 }}>
            <AppText variant="bodyStrong" style={{ fontSize: 13.5 }} numberOfLines={2}>
              {source.title}
            </AppText>
            <AppText variant="caption" color={colors.muted} style={{ marginTop: 2 }}>
              {source.publisher}
            </AppText>
          </View>
          <Ionicons name="open-outline" size={17} color={colors.science} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F4F8FB',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: '#DCEAF2',
    paddingHorizontal: space.md,
    paddingVertical: space.xs,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: space.xs },
  headerText: { fontSize: 10.5, letterSpacing: 0.6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingVertical: space.sm },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: '#E4EEF5' },
});
