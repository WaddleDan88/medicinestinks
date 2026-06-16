import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProfileView } from '@/components/profile-view';
import { ScreenHeader } from '@/components/screen-header';
import { IconButton } from '@/components/ui/icon-button';
import { useApp } from '@/context/app-context';
import { colors, space } from '@/constants/theme';

export default function ProfileScreen() {
  const { currentUser } = useApp();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title={currentUser.name}
        subtitle={`@${currentUser.handle}`}
        right={<IconButton name="settings-outline" color={colors.ink} diameter={38} size={22} />}
      />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <ProfileView userId={currentUser.id} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  content: { paddingTop: space.sm, paddingBottom: space.xxl },
});
