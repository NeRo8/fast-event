import { View } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import { SKELETON_STAGGER_MS, SkeletonPulse } from "@components/SkeletonPulse";
import { Text } from "@components/Text";

import { useProfile } from "@services/api/profile/queries";

const ProfileInfoBlockSkeleton = () => (
  <View style={styles.hero}>
    <SkeletonPulse>
      <View style={[styles.avatarCircle, styles.avatarSkeleton]} />
    </SkeletonPulse>
    <SkeletonPulse delayMs={SKELETON_STAGGER_MS} style={styles.nameSkeleton} />
    <SkeletonPulse
      delayMs={SKELETON_STAGGER_MS * 2}
      style={styles.usernameSkeleton}
    />
  </View>
);

export const ProfileInfoBlock = () => {
  const { data: profile, isLoading } = useProfile();

  if (isLoading) return <ProfileInfoBlockSkeleton />;

  const fullName =
    profile?.first_name && profile?.last_name
      ? `${profile.first_name} ${profile.last_name}`
      : null;

  const initials = fullName
    ? `${profile!.first_name![0]}${profile!.last_name![0]}`.toUpperCase()
    : (profile?.username?.[0]?.toUpperCase() ?? "?");

  return (
    <View style={styles.hero}>
      <View style={styles.avatarCircle}>
        <Text variant="headerLarge" style={styles.avatarText}>
          {initials}
        </Text>
      </View>
      {!!fullName && (
        <Text variant="subHeaderLarge" style={styles.fullName}>
          {fullName}
        </Text>
      )}
      <Text variant="labelMedium" style={styles.username}>
        @{profile?.username}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  hero: {
    backgroundColor: theme.colors.tint,
    alignItems: "center",
    paddingTop: 36,
    paddingBottom: 40,
    gap: 4,
  },

  avatarCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: theme.colors.onTintAlpha25,
    borderWidth: 3,
    borderColor: theme.colors.onTintAlpha60,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  avatarSkeleton: {
    borderWidth: 0,
  },
  avatarText: {
    color: theme.colors.onTint,
  },
  fullName: {
    color: theme.colors.onTint,
  },
  username: {
    color: theme.colors.onTintAlpha75,
  },

  nameSkeleton: {
    width: 160,
    height: 22,
    borderRadius: 6,
    backgroundColor: theme.colors.onTintAlpha25,
    marginTop: 4,
  },
  usernameSkeleton: {
    width: 100,
    height: 16,
    borderRadius: 4,
    backgroundColor: theme.colors.onTintAlpha25,
    marginTop: 2,
  },
}));
