import { Link } from 'expo-router';
import { View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { colors, space } from '@/constants/theme';

export default function NotFoundScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: space.md, padding: space.lg }}>
      <AppText variant="h2" align="center">
        This page doesn&rsquo;t exist.
      </AppText>
      <Link href="/">
        <AppText variant="link" color={colors.forest}>
          Go back to the feed
        </AppText>
      </Link>
    </View>
  );
}
