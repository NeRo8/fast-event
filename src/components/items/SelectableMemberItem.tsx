import { View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { MemberAvatarCol } from "./widgets/MemberAvatarCol";
import { MemberInfoBlock } from "./widgets/MemberInfoBlock";
import { MemberRole, MemberUser } from "./widgets/memberTypes";

export interface SelectableMemberItemProps {
  user: MemberUser;
  joined_at: string;
  role: MemberRole;
  isSelected: boolean;
}

export const SelectableMemberItem = ({
  user,
  joined_at,
  role,
  isSelected,
}: SelectableMemberItemProps) => {
  const { theme } = useUnistyles();

  return (
    <View style={[styles.card, isSelected && styles.cardSelected]}>
      <MemberAvatarCol user={user} joined_at={joined_at} role={role} />
      <MemberInfoBlock user={user} joined_at={joined_at} />
      {isSelected && (
        <Ionicons name="checkmark-circle" size={22} color={theme.colors.tint} />
      )}
    </View>
  );
};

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
