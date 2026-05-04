import { View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

import { MemberUser, getMemberDisplayData } from "./memberTypes";

interface MemberInfoBlockProps {
  user: MemberUser;
  joined_at: string;
  phoneNumber?: string;
}

export const MemberInfoBlock = ({
  user,
  joined_at,
  phoneNumber,
}: MemberInfoBlockProps) => {
  const { theme } = useUnistyles();
  const { fullName, joinedDate } = getMemberDisplayData(user, joined_at);

  return (
    <View style={styles.info}>
      <Text style={styles.name} numberOfLines={1}>
        {fullName ?? user.username}
      </Text>
      {!!fullName && <Text style={styles.username}>@{user.username}</Text>}
      {!!phoneNumber && (
        <View style={styles.phoneRow}>
          <Ionicons
            name="call-outline"
            size={12}
            color={theme.colors.tertiaryLabel}
          />
          <Text style={styles.phoneNumber}>{phoneNumber}</Text>
        </View>
      )}
      <Text style={styles.joined}>Joined {joinedDate}</Text>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  info: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.label,
  },
  username: {
    fontSize: 13,
    color: theme.colors.secondaryLabel,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  phoneNumber: {
    fontSize: 13,
    color: theme.colors.secondaryLabel,
  },
  joined: {
    fontSize: 13,
    color: theme.colors.tertiaryLabel,
  },
}));
