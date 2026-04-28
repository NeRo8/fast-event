import { colors } from "@/src/constants/colors";
import { OrgMember } from "@/src/services/api/organizations/types";
import { StyleSheet, Text, View } from "react-native";

const ROLE_CONFIG = {
  org_admin: { label: "Admin", bg: "rgba(0, 122, 255, 0.1)", color: colors.tint },
  worker: { label: "Worker", bg: colors.tertiarySystemBackground, color: colors.secondaryLabel },
} as const;

export const MemberItem = ({ user, role, joined_at }: OrgMember) => {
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

  const roleConfig = role ? ROLE_CONFIG[role] : ROLE_CONFIG.worker;

  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {fullName ?? user.username}
          </Text>
          <View style={[styles.roleBadge, { backgroundColor: roleConfig.bg }]}>
            <Text style={[styles.roleText, { color: roleConfig.color }]}>
              {roleConfig.label}
            </Text>
          </View>
        </View>

        {fullName ? (
          <Text style={styles.username}>@{user.username}</Text>
        ) : null}

        <Text style={styles.joined}>Joined {joinedDate}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.systemBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 14,
    gap: 12,
    boxShadow: colors.shadowCard,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "rgba(0, 122, 255, 0.12)",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  avatarText: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.tint,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: colors.label,
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderCurve: "continuous",
  },
  roleText: {
    fontSize: 11,
    fontWeight: "600",
  },
  username: {
    fontSize: 13,
    color: colors.secondaryLabel,
  },
  joined: {
    fontSize: 12,
    color: colors.tertiaryLabel,
    marginTop: 1,
  },
});
