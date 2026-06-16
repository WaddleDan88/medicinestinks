import { Ionicons } from '@expo/vector-icons';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { colors, radius, shadow } from '@/constants/theme';

const META: Record<string, { label: string; icon: string; activeIcon: string }> = {
  index: { label: 'Home', icon: 'home-outline', activeIcon: 'home' },
  explore: { label: 'Explore', icon: 'compass-outline', activeIcon: 'compass' },
  post: { label: 'Post', icon: 'add', activeIcon: 'add' },
  saved: { label: 'Saved', icon: 'bookmark-outline', activeIcon: 'bookmark' },
  profile: { label: 'Profile', icon: 'person-outline', activeIcon: 'person' },
};

/** Custom bottom navigation with a raised center "Post" button. */
export function TabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      {state.routes.map((route, index) => {
        const meta = META[route.name];
        if (!meta) return null;
        const focused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        if (route.name === 'post') {
          return (
            <Pressable key={route.key} onPress={onPress} style={styles.postWrap}>
              <LinearGradient
                colors={[colors.forest, colors.leaf]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.postBtn}>
                <Ionicons name="add" size={30} color={colors.white} />
              </LinearGradient>
            </Pressable>
          );
        }

        return (
          <Pressable key={route.key} onPress={onPress} style={styles.tab} hitSlop={6}>
            <Ionicons
              name={(focused ? meta.activeIcon : meta.icon) as any}
              size={24}
              color={focused ? colors.forest : colors.muted}
            />
            <AppText
              variant="tiny"
              color={focused ? colors.forest : colors.muted}
              style={{ fontSize: 10.5 }}>
              {meta.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: colors.card,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderTopWidth: 1,
    borderColor: colors.line,
    paddingTop: 10,
    paddingHorizontal: 6,
    ...shadow.lg,
  },
  tab: { flex: 1, alignItems: 'center', gap: 3 },
  postWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  postBtn: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -22,
    borderWidth: 4,
    borderColor: colors.cream,
    ...shadow.glow,
  },
});
