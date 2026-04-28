import { StyleSheet, View } from "react-native";

import { CallButton } from "@components/buttons/CallButton";

import { colors } from "@constants/colors";

import { MemberAvatarCol } from "./widgets/MemberAvatarCol";
import { MemberInfoBlock } from "./widgets/MemberInfoBlock";
import { MemberRole, MemberUser } from "./widgets/memberTypes";

export interface MemberItemProps {
  user: MemberUser;
  joined_at: string;
  role: MemberRole;
  phoneNumber: string | undefined;
}

export const MemberItem = ({
  user,
  joined_at,
  role,
  phoneNumber,
}: MemberItemProps) => (
  <View style={styles.card}>
    <MemberAvatarCol user={user} joined_at={joined_at} role={role} />
    <MemberInfoBlock
      user={user}
      joined_at={joined_at}
      phoneNumber={phoneNumber}
    />
    {!!phoneNumber && <CallButton phoneNumber={phoneNumber} />}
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
  },
});
