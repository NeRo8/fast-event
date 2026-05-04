import { View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

import type { EventResponse } from "@services/api/events/types";

import { formatDate } from "@utils/format";

type EventHeaderCardProps = {
  event: EventResponse;
  isActive: boolean;
};

export const EventHeaderCard = ({ event, isActive }: EventHeaderCardProps) => {
  const { theme } = useUnistyles();

  return (
    <View style={styles.headerCard}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>{event.title}</Text>
        <View
          style={[
            styles.badge,
            isActive ? styles.badgeActive : styles.badgeClosed,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              isActive ? styles.badgeTextActive : styles.badgeTextClosed,
            ]}
          >
            {isActive ? "Active" : "Closed"}
          </Text>
        </View>
      </View>

      {!!event.description && (
        <Text style={styles.description}>{event.description}</Text>
      )}

      <View style={styles.metaRow}>
        <Ionicons
          name="calendar-outline"
          size={15}
          color={theme.colors.tertiaryLabel}
        />
        <Text style={styles.metaText}>
          Created {formatDate(event.created_at)}
        </Text>
      </View>

      {!!event.closed_at && (
        <View style={styles.metaRow}>
          <Ionicons
            name="lock-closed-outline"
            size={15}
            color={theme.colors.tertiaryLabel}
          />
          <Text style={styles.metaText}>
            Closed {formatDate(event.closed_at)}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  headerCard: {
    backgroundColor: theme.colors.secondarySystemBackground,
    borderRadius: 16,
    borderCurve: "continuous",
    padding: 18,
    gap: 10,
    boxShadow: theme.colors.shadowCard,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontWeight: "700",
    color: theme.colors.label,
    lineHeight: 26,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 2,
  },
  badgeActive: {
    backgroundColor: theme.colors.successMutedBg,
  },
  badgeClosed: {
    backgroundColor: theme.colors.tertiarySystemFill,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  badgeTextActive: {
    color: theme.colors.success,
  },
  badgeTextClosed: {
    color: theme.colors.secondaryLabel,
  },
  description: {
    fontSize: 15,
    color: theme.colors.secondaryLabel,
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    fontSize: 13,
    color: theme.colors.tertiaryLabel,
  },
}));
