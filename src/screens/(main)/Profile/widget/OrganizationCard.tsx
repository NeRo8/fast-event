import { Pressable, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import {
  SKELETON_STAGGER_MS,
  SkeletonPulse,
} from "@components/SkeletonPulse";
import { Text } from "@components/Text";

import { useOrganization } from "@services/api/organizations/queries";

import { useSelectedOrganizationIdSelector } from "@store/AppStore";

const OrganizationCardSkeleton = () => (
  <View style={styles.card}>
    <SkeletonPulse>
      <View style={styles.orgRow}>
        <View style={[styles.orgIconWrap, styles.skeletonBlock]} />
        <View style={styles.orgText}>
          <View style={styles.skeletonOrgName} />
          <View style={styles.skeletonOrgDescription} />
        </View>
      </View>
    </SkeletonPulse>
    <View style={styles.cardDivider} />
    <SkeletonPulse delayMs={SKELETON_STAGGER_MS} style={styles.changeOrgRow}>
      <View style={styles.skeletonActionLabel} />
      <View style={styles.skeletonChevron} />
    </SkeletonPulse>
    <SkeletonPulse
      delayMs={SKELETON_STAGGER_MS * 2}
      style={styles.changeOrgRow}
    >
      <View style={[styles.skeletonActionLabel, { width: 88 }]} />
      <View style={styles.skeletonChevron} />
    </SkeletonPulse>
  </View>
);

export const OrganizationCard = () => {
  const navigation = useNavigation();
  const { theme } = useUnistyles();
  const selectedOrganizationId = useSelectedOrganizationIdSelector();
  const {
    data: organization,
    isLoading,
    isFetching,
  } = useOrganization(selectedOrganizationId);

  const handleChangeOrganization = () => {
    Haptics.selectionAsync();
    navigation.navigate("ChooseOrganization");
  };

  const handleInvitations = () => {
    Haptics.selectionAsync();
    navigation.navigate("OrganizationInvitations");
  };

  if (isLoading || isFetching) return <OrganizationCardSkeleton />;

  return (
    <View style={styles.card}>
      <View style={styles.orgRow}>
        <View style={styles.orgIconWrap}>
          <Ionicons
            name="business-outline"
            size={18}
            color={theme.colors.tint}
          />
        </View>
        <View style={styles.orgText}>
          <Text variant="subHeaderSmall" style={styles.orgName}>
            {organization?.name ?? "—"}
          </Text>
          {!!organization?.description && (
            <Text
              variant="description"
              style={styles.orgDescription}
              numberOfLines={2}
            >
              {organization.description}
            </Text>
          )}
        </View>
      </View>
      <View style={styles.cardDivider} />
      <Pressable
        onPress={handleChangeOrganization}
        style={({ pressed }) => [
          styles.changeOrgRow,
          pressed && styles.pressed,
        ]}
      >
        <Text variant="body" style={styles.changeOrgText}>
          Switch organization
        </Text>
        <Ionicons name="chevron-forward" size={16} color={theme.colors.tint} />
      </Pressable>
      <Pressable
        onPress={handleInvitations}
        style={({ pressed }) => [
          styles.changeOrgRow,
          pressed && styles.pressed,
        ]}
      >
        <Text variant="body" style={styles.changeOrgText}>
          Invitations
        </Text>
        <Ionicons name="chevron-forward" size={16} color={theme.colors.tint} />
      </Pressable>
    </View>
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
  cardDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.separator,
    marginLeft: 16,
  },

  orgRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  orgIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderCurve: "continuous",
    backgroundColor: theme.colors.tintAlpha08,
    alignItems: "center",
    justifyContent: "center",
  },
  orgText: {
    flex: 1,
    gap: 2,
  },
  orgName: {
    color: theme.colors.secondaryLabel,
  },
  orgDescription: {
    color: theme.colors.secondaryLabel,
    lineHeight: 18,
  },
  changeOrgRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  changeOrgText: {
    color: theme.colors.tint,
  },

  pressed: {
    opacity: 0.6,
  },

  skeletonBlock: {
    backgroundColor: theme.colors.separator,
  },
  skeletonOrgName: {
    width: "72%",
    maxWidth: 220,
    height: 16,
    borderRadius: 5,
    backgroundColor: theme.colors.separator,
  },
  skeletonOrgDescription: {
    width: "92%",
    maxWidth: 280,
    height: 12,
    borderRadius: 4,
    marginTop: 6,
    backgroundColor: theme.colors.separator,
  },
  skeletonActionLabel: {
    width: 132,
    height: 15,
    borderRadius: 4,
    backgroundColor: theme.colors.separator,
  },
  skeletonChevron: {
    width: 16,
    height: 16,
    borderRadius: 3,
    backgroundColor: theme.colors.separator,
  },
}));
