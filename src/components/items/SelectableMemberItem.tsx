import { colors } from "@/src/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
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
}: SelectableMemberItemProps) => (
  <View style={[styles.card, isSelected && styles.cardSelected]}>
    <MemberAvatarCol user={user} joined_at={joined_at} role={role} />
    <MemberInfoBlock user={user} joined_at={joined_at} />
    {isSelected && (
      <Ionicons name="checkmark-circle" size={22} color={colors.tint} />
    )}
  </View>
);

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
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  cardSelected: {
    borderColor: colors.tint,
    backgroundColor: "rgba(0, 122, 255, 0.04)",
  },
});
