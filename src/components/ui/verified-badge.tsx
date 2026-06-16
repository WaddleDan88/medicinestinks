import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { colors, radius } from '@/constants/theme';

import { AppText } from './app-text';

/** The "Verified info" pill used on sourced science posts. */
export function VerifiedInfoBadge() {
  return (
    <View style={styles.badge}>
      <Ionicons name="shield-checkmark" size={13} color={colors.verified} />
      <AppText variant="tiny" color={colors.verified} style={styles.text}>
        Verified info
      </AppText>
    </View>
  );
}

/** Small inline tick next to a verified user's name. */
export function VerifiedTick({ size = 15 }: { size?: number }) {
  return <Ionicons name="checkmark-circle" size={size} color={colors.verified} />;
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    backgroundColor: '#DCEFE9',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
  },
  text: { fontSize: 11.5, letterSpacing: 0.2 },
});
