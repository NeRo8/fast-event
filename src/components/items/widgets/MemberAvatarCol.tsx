import { memo } from "react";

import { View } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import { Text } from "@components/Text";

import { getUserInitials } from "@utils/user";

import { ROLE_CONFIG } from "@constants/role";

import { MemberRole } from "./memberTypes";

interface MemberAvatarColProps {
  firstName?: string | null;
  lastName?: string | null;
  email: string;
  joinedAt: string;
  role: MemberRole;
}

export const MemberAvatarCol = memo(function MemberAvatarCol({
  firstName,
  lastName,
  email,
  role,
}: MemberAvatarColProps) {
  const initials = getUserInitials(firstName, lastName) ?? email[0]?.toUpperCase();
  const roleBadge = role ? ROLE_CONFIG[role] : ROLE_CONFIG.member;

  return (
    <View style={styles.avatarCol}>
      <View style={styles.avatar}>
        <Text variant="subHeaderSmall" style={styles.avatarText}>
          {initials}
        </Text>
      </View>
      <View style={[styles.roleBadge, { backgroundColor: roleBadge.bg }]}>
        <Text variant="labelSmall" style={{ color: roleBadge.color }}>
          {roleBadge.label}
        </Text>
      </View>
    </View>
  );
});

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
    color: theme.colors.tint,
  },
  roleBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
    borderCurve: "continuous",
  },
}));
