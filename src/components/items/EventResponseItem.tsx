import { View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

import type { EventResponse } from "@services/api/events/types";

import { getUserFullname, getUserInitials } from "@utils/user";

type EventResponseItemProps = {
  response: EventResponse;
  responseLabel: string;
};

export const EventResponseItem = ({
  response,
  responseLabel,
}: EventResponseItemProps) => {
  const { theme } = useUnistyles();
  const { user, comment } = response;

  const initials =
    getUserInitials(user.first_name, user.last_name) ??
    user.email[0]?.toUpperCase();
  const fullName = getUserFullname(user.first_name, user.last_name);

  return (
    <View style={styles.responseRow}>
      <View style={styles.avatar}>
        <Text variant="subHeaderSmall" style={styles.avatarText}>
          {initials}
        </Text>
      </View>
      <View style={styles.responseInfo}>
        <Text variant="subHeaderSmall" style={styles.responseName}>
          {fullName ?? user.email}
        </Text>
        <View style={styles.responseStatusRow}>
          <Ionicons
            name="checkmark-circle-outline"
            size={13}
            color={theme.colors.tint}
          />
          <Text variant="labelMedium" style={styles.responseStatus}>
            {responseLabel}
          </Text>
        </View>
        {!!comment && (
          <Text variant="description" style={styles.comment}>
            {comment}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  responseRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
    backgroundColor: theme.colors.secondarySystemBackground,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.tint,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: theme.colors.onTint,
  },
  responseInfo: {
    flex: 1,
    gap: 3,
  },
  responseName: {
    color: theme.colors.secondaryLabel,
  },
  responseStatusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  responseStatus: {
    fontWeight: "500",
    color: theme.colors.tint,
  },
  comment: {
    color: theme.colors.tertiaryLabel,
  },
}));
