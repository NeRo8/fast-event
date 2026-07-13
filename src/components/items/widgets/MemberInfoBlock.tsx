import { memo } from "react";

import { View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

import { formatDateShort } from "@utils/format";
import { getUserFullname } from "@utils/user";

interface MemberInfoBlockProps {
  firstName?: string | null;
  lastName?: string | null;
  email: string;
  joinedAt: string;
  phoneNumber?: string;
}

export const MemberInfoBlock = memo(function MemberInfoBlock({
  firstName,
  lastName,
  joinedAt,
  email,
  phoneNumber,
}: MemberInfoBlockProps) {
  const { theme } = useUnistyles();
  const fullName = getUserFullname(firstName, lastName);
  const joinedDate = formatDateShort(joinedAt);

  return (
    <View style={styles.info}>
      <Text variant="subHeaderSmall" style={styles.name} numberOfLines={1}>
        {fullName ?? email}
      </Text>
      {!!phoneNumber && (
        <View style={styles.phoneRow}>
          <Ionicons
            name="call-outline"
            size={12}
            color={theme.colors.tertiaryLabel}
          />
          <Text variant="labelMedium" style={styles.phoneNumber}>
            {phoneNumber}
          </Text>
        </View>
      )}
      <Text variant="description" style={styles.joined}>
        Joined {joinedDate}
      </Text>
    </View>
  );
});

const styles = StyleSheet.create((theme) => ({
  info: {
    flex: 1,
    gap: 3,
  },
  name: {
    color: theme.colors.secondaryLabel,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  phoneNumber: {
    color: theme.colors.secondaryLabel,
  },
  joined: {
    color: theme.colors.tertiaryLabel,
  },
}));
