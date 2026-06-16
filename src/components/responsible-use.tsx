import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { colors, radius, space } from '@/constants/theme';

/** Small "21+" pill for subtle age framing. */
export function AgePill({ label = '21+' }: { label?: string }) {
  return (
    <View style={styles.agePill}>
      <AppText variant="tiny" color={colors.forest} style={{ fontSize: 11 }}>
        {label}
      </AppText>
    </View>
  );
}

/** Footer/banner reinforcing the responsible-use framing — no sales, education only. */
export function ResponsibleUseBanner() {
  return (
    <View style={styles.banner}>
      <Ionicons name="shield-checkmark-outline" size={18} color={colors.leaf} />
      <View style={{ flex: 1 }}>
        <AppText variant="label" color={colors.pine}>
          Community & education only
        </AppText>
        <AppText variant="caption" color={colors.inkSoft} style={{ marginTop: 2 }}>
          No sales or transactions. For adults 21+ and registered medical patients. Always consult
          your care team.
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  agePill: {
    backgroundColor: colors.mist,
    borderWidth: 1,
    borderColor: colors.sageSoft,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.sm,
    backgroundColor: colors.mist,
    borderRadius: radius.lg,
    padding: space.md,
    borderWidth: 1,
    borderColor: colors.sageSoft,
  },
});
