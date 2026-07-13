import { View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

import type { EventDetail } from "@services/api/events/types";

import { formatDate } from "@utils/format";

type EventHeaderCardProps = {
  event: EventDetail;
};

export const EventHeaderCard = ({ event }: EventHeaderCardProps) => {
  const { theme } = useUnistyles();

  const isOpen = event.status === "open";

  return (
    <View style={styles.headerCard}>
      <View style={styles.titleRow}>
        <Text variant="headerSmall" style={styles.title}>
          {event.title}
        </Text>
        <View
          style={[styles.badge, isOpen ? styles.badgeOpen : styles.badgeClosed]}
        >
          <Text
            variant="labelSmall"
            style={isOpen ? styles.badgeTextOpen : styles.badgeTextClosed}
          >
            {isOpen ? "Open" : "Closed"}
          </Text>
        </View>
      </View>

      {!!event.description && (
        <Text variant="body" style={styles.description}>
          {event.description}
        </Text>
      )}

      <View style={styles.metaRow}>
        <Ionicons
          name="calendar-outline"
          size={15}
          color={theme.colors.tertiaryLabel}
        />
        <Text variant="description" style={styles.metaText}>
          Created {formatDate(event.created_at)}
        </Text>
      </View>

      {!!event.expires_at && (
        <View style={styles.metaRow}>
          <Ionicons
            name="hourglass-outline"
            size={15}
            color={theme.colors.tertiaryLabel}
          />
          <Text variant="description" style={styles.metaText}>
            {isOpen ? "Expires" : "Expired"} {formatDate(event.expires_at)}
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
    lineHeight: 26,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 2,
  },
  badgeOpen: {
    backgroundColor: theme.colors.successMutedBg,
  },
  badgeClosed: {
    backgroundColor: theme.colors.tertiarySystemFill,
  },
  badgeTextOpen: {
    color: theme.colors.success,
  },
  badgeTextClosed: {
    color: theme.colors.secondaryLabel,
  },
  description: {
    color: theme.colors.secondaryLabel,
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    color: theme.colors.tertiaryLabel,
  },
}));
