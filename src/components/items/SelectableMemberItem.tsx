import { memo } from "react";

import { View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { MemberAvatarCol } from "./widgets/MemberAvatarCol";
import { MemberInfoBlock } from "./widgets/MemberInfoBlock";
import { MemberRole } from "./widgets/memberTypes";

export interface SelectableMemberItemProps {
  firstName?: string | null;
  lastName?: string | null;
  username: string;
  joined_at: string;
  role: MemberRole;
  isSelected: boolean;
}

export const SelectableMemberItem = memo(function SelectableMemberItem({
  firstName,
  lastName,
  username,
  joined_at,
  role,
  isSelected,
}: SelectableMemberItemProps) {
  const { theme } = useUnistyles();

  return (
    <View style={[styles.card, isSelected && styles.cardSelected]}>
      <MemberAvatarCol
        firstName={firstName}
        lastName={lastName}
        username={username}
        joinedAt={joined_at}
        role={role}
      />
      <MemberInfoBlock
        firstName={firstName}
        lastName={lastName}
        username={username}
        joinedAt={joined_at}
      />
      {isSelected && (
        <Ionicons name="checkmark-circle" size={22} color={theme.colors.tint} />
      )}
    </View>
  );
});

const styles = StyleSheet.create((theme) => ({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 14,
    gap: 12,
    boxShadow: theme.colors.shadowCard,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  cardSelected: {
    borderColor: theme.colors.tint,
    backgroundColor: theme.colors.tintAlpha04,
  },
}));
