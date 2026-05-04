import { View } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import { Text } from "@components/Text";

import { ROLE_CONFIG } from "@constants/role";

import { MemberRole, MemberUser, getMemberDisplayData } from "./memberTypes";

interface MemberAvatarColProps {
  user: MemberUser;
  joined_at: string;
  role: MemberRole;
}

export const MemberAvatarCol = ({
  user,
  joined_at,
  role,
}: MemberAvatarColProps) => {
  const { initials } = getMemberDisplayData(user, joined_at);
  const roleBadge = role ? ROLE_CONFIG[role] : ROLE_CONFIG.worker;

  return (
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
  );
};

const styles = StyleSheet.create((theme) => ({
  avatarCol: {
    alignItems: "center",
    gap: 6,
    flexShrink: 0,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: theme.colors.tintAlpha12,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 17,
    fontWeight: "700",
    color: theme.colors.tint,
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
}));
