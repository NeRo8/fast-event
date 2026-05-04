import { View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import {
  SKELETON_STAGGER_MS,
  SkeletonPulse,
} from "@components/SkeletonPulse";
import { Text } from "@components/Text";

import { useProfile } from "@services/api/profile/queries";

type InfoRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string | undefined | null;
  isLast?: boolean;
};

const InfoRow = ({ icon, label, value, isLast }: InfoRowProps) => {
  const { theme } = useUnistyles();

  if (!value) return null;

  return (
    <View style={[styles.infoRow, isLast && styles.infoRowLast]}>
      <View style={styles.infoIconWrap}>
        <Ionicons name={icon} size={16} color={theme.colors.tint} />
      </View>
      <View style={styles.infoText}>
        <Text variant="labelSmall" style={styles.infoLabel}>
          {label}
        </Text>
        <Text variant="body" style={styles.infoValue}>
          {value}
        </Text>
      </View>
    </View>
  );
};

const ContactCardSkeleton = () => (
  <>
    <Text variant="labelSmall" style={styles.sectionHeader}>
      CONTACT
    </Text>
    <View style={styles.card}>
      <SkeletonPulse>
        <View style={styles.infoRow}>
          <View style={[styles.infoIconWrap, styles.skeleton]} />
          <View style={styles.infoText}>
            <View style={[styles.skeletonLine, { width: 48 }]} />
            <View style={[styles.skeletonLine, { width: 160, marginTop: 6 }]} />
          </View>
        </View>
      </SkeletonPulse>
      <SkeletonPulse delayMs={SKELETON_STAGGER_MS}>
        <View style={[styles.infoRow, styles.infoRowLast]}>
          <View style={[styles.infoIconWrap, styles.skeleton]} />
          <View style={styles.infoText}>
            <View style={[styles.skeletonLine, { width: 40 }]} />
            <View style={[styles.skeletonLine, { width: 140, marginTop: 6 }]} />
          </View>
        </View>
      </SkeletonPulse>
    </View>
  </>
);

export const ContactCard = () => {
  const { data: profile, isLoading } = useProfile();

  if (isLoading) return <ContactCardSkeleton />;

  if (!profile?.email && !profile?.phone_number) return null;

  return (
    <>
      <Text variant="labelSmall" style={styles.sectionHeader}>
        CONTACT
      </Text>
      <View style={styles.card}>
        <InfoRow icon="mail-outline" label="Email" value={profile?.email} />
        <InfoRow
          icon="call-outline"
          label="Phone"
          value={profile?.phone_number}
          isLast
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create((theme) => ({
  card: {
    backgroundColor: theme.colors.systemBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    overflow: "hidden",
    boxShadow: theme.colors.shadowCard,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 13,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  infoRowLast: {
    borderBottomWidth: 0,
  },
  infoIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderCurve: "continuous",
    backgroundColor: theme.colors.tintAlpha08,
    alignItems: "center",
    justifyContent: "center",
  },
  infoText: {
    flex: 1,
    gap: 1,
  },
  infoLabel: {
    color: theme.colors.tertiaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },
  infoValue: {
    color: theme.colors.label,
  },

  sectionHeader: {
    color: theme.colors.tertiaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 12,
    marginBottom: 4,
    paddingHorizontal: 4,
  },

  skeleton: {
    backgroundColor: theme.colors.separator,
  },
  skeletonLine: {
    height: 12,
    borderRadius: 4,
    backgroundColor: theme.colors.separator,
  },
}));
