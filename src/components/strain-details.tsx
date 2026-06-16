import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { StarRating } from '@/components/ui/star-rating';
import { colors, radius, space } from '@/constants/theme';
import type { StrainInfo, StrainKind } from '@/data/types';

const KIND_COLOR: Record<StrainKind, string> = {
  Indica: colors.strain,
  Sativa: colors.amber,
  Hybrid: colors.leaf,
};

function KindPill({ kind }: { kind: StrainKind }) {
  return (
    <View style={[styles.kindPill, { backgroundColor: KIND_COLOR[kind] }]}>
      <AppText variant="tiny" color={colors.white} style={{ fontSize: 11, letterSpacing: 0.3 }}>
        {kind}
      </AppText>
    </View>
  );
}

function MiniTag({ label, tint, color }: { label: string; tint: string; color: string }) {
  return (
    <View style={[styles.miniTag, { backgroundColor: tint }]}>
      <AppText variant="label" color={color} style={{ fontSize: 12 }}>
        {label}
      </AppText>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <AppText variant="tiny" color={colors.muted} style={{ fontSize: 10.5 }}>
        {label}
      </AppText>
      <AppText variant="h3" color={colors.canopy} style={{ fontSize: 16 }}>
        {value}
      </AppText>
    </View>
  );
}

export function StrainDetails({ strain }: { strain: StrainInfo }) {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <AppText variant="h3" numberOfLines={1}>
            {strain.name}
          </AppText>
          <View style={styles.kindRow}>
            <KindPill kind={strain.kind} />
            <StarRating rating={strain.rating} size={15} showValue />
          </View>
        </View>
      </View>

      {(strain.thc || strain.cbd) && (
        <View style={styles.statsRow}>
          {strain.thc ? <Stat label="THC" value={strain.thc} /> : null}
          {strain.cbd ? <Stat label="CBD" value={strain.cbd} /> : null}
        </View>
      )}

      <View style={styles.section}>
        <AppText variant="tiny" color={colors.muted} style={styles.sectionLabel}>
          EFFECTS
        </AppText>
        <View style={styles.tagWrap}>
          {strain.effects.map((e) => (
            <MiniTag key={e} label={e} tint={colors.mist} color={colors.pine} />
          ))}
        </View>
      </View>

      {strain.flavors && strain.flavors.length > 0 && (
        <View style={styles.section}>
          <AppText variant="tiny" color={colors.muted} style={styles.sectionLabel}>
            FLAVOR
          </AppText>
          <View style={styles.tagWrap}>
            {strain.flavors.map((f) => (
              <MiniTag key={f} label={f} tint={colors.terpene} color={colors.amber} />
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cream,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: space.md,
    gap: space.sm,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center' },
  kindRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: 6 },
  kindPill: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
  },
  statsRow: { flexDirection: 'row', gap: space.sm },
  stat: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingVertical: space.xs,
    paddingHorizontal: space.sm,
    gap: 2,
  },
  section: { gap: 8 },
  sectionLabel: { fontSize: 10.5, letterSpacing: 0.6 },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  miniTag: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
  },
});
