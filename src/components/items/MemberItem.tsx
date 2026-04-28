import { colors } from "@/src/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";

export interface MemberItemProps {
  user: {
    first_name?: string | null;
    last_name?: string | null;
    username: string;
  };
  joined_at: string;
  role: "manager" | "worker" | "org_admin" | undefined;
  phoneNumber: string | undefined;
}

const ROLE_CONFIG = {
  manager: {
    label: "Manager",
    bg: "rgba(0, 122, 255, 0.1)",
    color: colors.tint,
  },
  worker: {
    label: "Worker",
    bg: colors.tertiarySystemBackground,
    color: colors.secondaryLabel,
  },
  org_admin: {
    label: "Admin",
    bg: "rgba(0, 122, 255, 0.1)",
    color: colors.tint,
  },
} as const;

const CallButton = ({ phoneNumber }: { phoneNumber: string }) => {
  const handlePress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Linking.openURL(`tel:${phoneNumber}`);
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.callButton,
        pressed && styles.callButtonPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Call ${phoneNumber}`}
    >
      <Ionicons name="call" size={16} color={colors.onTint} />
    </Pressable>
  );
};

export const MemberItem = ({
  user,
  joined_at,
  role,
  phoneNumber,
}: MemberItemProps) => {
  const fullName =
    user.first_name && user.last_name
      ? `${user.first_name} ${user.last_name}`
      : null;

  const initials = fullName
    ? `${user.first_name![0]}${user.last_name![0]}`.toUpperCase()
    : user.username[0].toUpperCase();

  const joinedDate = new Date(joined_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const roleBadge = role ? ROLE_CONFIG[role] : ROLE_CONFIG.worker;

  return (
    <View style={styles.card}>
      <View style={styles.avatarCol}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <View style={[styles.roleBadge, { backgroundColor: roleBadge.bg }]}>
          <Text style={[styles.roleText, { color: roleBadge.color }]}>
            {roleBadge.label}
          </Text>
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {fullName ?? user.username}
        </Text>

        {fullName ? (
          <Text style={styles.username}>@{user.username}</Text>
        ) : null}

        {phoneNumber ? (
          <View style={styles.phoneRow}>
            <Ionicons
              name="call-outline"
              size={12}
              color={colors.tertiaryLabel}
            />
            <Text style={styles.phoneNumber}>{phoneNumber}</Text>
          </View>
        ) : null}

        <Text style={styles.joined}>Joined {joinedDate}</Text>
      </View>

      {phoneNumber ? <CallButton phoneNumber={phoneNumber} /> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 14,
    gap: 12,
    boxShadow: colors.shadowCard,
  },

  /* ── Avatar column ── */
  avatarCol: {
    alignItems: "center",
    gap: 6,
    flexShrink: 0,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "rgba(0, 122, 255, 0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.tint,
  },
  roleBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
    borderCurve: "continuous",
  },
  roleText: {
    fontSize: 10,
    fontWeight: "600",
  },

  /* ── Info ── */
  info: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.label,
  },
  username: {
    fontSize: 13,
    color: colors.secondaryLabel,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  phoneNumber: {
    fontSize: 13,
    color: colors.secondaryLabel,
  },
  joined: {
    fontSize: 12,
    color: colors.tertiaryLabel,
  },

  /* ── Call button ── */
  callButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.callButton,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    boxShadow: colors.shadowPrimaryButton,
  },
  callButtonPressed: {
    opacity: 0.7,
  },
});
