import { View } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import {
  SKELETON_STAGGER_MS,
  SkeletonPulse,
} from "@components/SkeletonPulse";

const ResponseOptionSkeleton = ({ index }: { index: number }) => (
  <SkeletonPulse delayMs={SKELETON_STAGGER_MS * index}>
    <View style={styles.responseOption} />
  </SkeletonPulse>
);

export const EventDetailSkeleton = () => (
  <View style={styles.container}>
    <SkeletonPulse>
      <View style={styles.headerCard}>
        <View style={styles.titleRow}>
          <View style={[styles.line, { flex: 1, height: 22 }]} />
          <View style={styles.badge} />
        </View>
        <View style={[styles.line, { width: "90%" }]} />
        <View style={[styles.line, { width: "70%" }]} />
        <View style={styles.metaRow}>
          <View style={styles.metaIcon} />
          <View style={[styles.line, { width: 180 }]} />
        </View>
      </View>
    </SkeletonPulse>

    <View style={styles.responseSection}>
      <SkeletonPulse delayMs={SKELETON_STAGGER_MS}>
        <View style={[styles.line, { width: 100 }]} />
      </SkeletonPulse>
      <View style={styles.responseGrid}>
        {Array.from({ length: 5 }, (_, index) => (
          <ResponseOptionSkeleton key={index} index={index + 2} />
        ))}
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: 12,
    padding: 16,
  },

  headerCard: {
    backgroundColor: theme.colors.secondarySystemBackground,
    borderRadius: 16,
    borderCurve: "continuous",
    padding: 18,
    gap: 12,
    boxShadow: theme.colors.shadowCard,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  line: {
    height: 14,
    borderRadius: 4,
    backgroundColor: theme.colors.separator,
  },
  badge: {
    width: 58,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.separator,
    flexShrink: 0,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },
  metaIcon: {
    width: 15,
    height: 15,
    borderRadius: 4,
    backgroundColor: theme.colors.separator,
  },

  responseSection: {
    gap: 10,
  },
  responseGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  responseOption: {
    width: 120,
    height: 44,
    borderRadius: 12,
    backgroundColor: theme.colors.separator,
  },
}));
