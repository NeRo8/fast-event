import { View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet } from "react-native-unistyles";

import { Text } from "@components/Text";

import type { EventResponseItem as EventResponseItemType } from "@services/api/events/types";

import { RESPONSE_OPTIONS } from "@constants/events";

type getUserInitialsParams = {
  firstName?: string;
  lastName?: string;
  username: string;
};

const getUserInitials = ({
  firstName,
  lastName,
  username,
}: getUserInitialsParams) => {
  const first = firstName?.[0] ?? "";
  const last = lastName?.[0] ?? "";
  return (first + last).toUpperCase() || username[0].toUpperCase();
};

export const EventResponseItem = ({
  response,
  user,
}: EventResponseItemType) => {
  const cfg = RESPONSE_OPTIONS.find((o) => o.value === response)!;

  return (
    <View style={styles.responseRow}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {getUserInitials({
            firstName: user.first_name,
            lastName: user.last_name,
            username: user.username,
          })}
        </Text>
      </View>
      <View style={styles.responseInfo}>
        <Text style={styles.responseName}>
          {user.first_name && user.last_name
            ? `${user.first_name} ${user.last_name}`
            : user.username}
        </Text>
        <View style={styles.responseStatusRow}>
          <Ionicons name={cfg.icon} size={13} color={cfg.color} />
          <Text style={[styles.responseStatus, { color: cfg.color }]}>
            {cfg.label}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.colors.secondaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    paddingHorizontal: 2,
  },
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
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.onTint,
  },
  responseInfo: {
    flex: 1,
    gap: 3,
  },
  responseName: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.label,
  },
  responseStatusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  responseStatus: {
    fontSize: 13,
    fontWeight: "500",
  },
}));
