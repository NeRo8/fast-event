import { Pressable, View } from "react-native";

import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { StyleSheet } from "react-native-unistyles";

import { SkeletonPulse } from "@components/SkeletonPulse";
import { Text } from "@components/Text";

import { GlobalNativeStackNavigationProp } from "@navigations/types";

import { Event } from "@services/api/events/types";

import { formatDate } from "@utils/format";

const STATUS_CONFIG = {
  active: { label: "Active" },
  closed: { label: "Closed" },
};

export const EventItem = ({
  id,
  title,
  description,
  status,
  created_at,
}: Event) => {
  const navigation = useNavigation<GlobalNativeStackNavigationProp<"Event">>();

  const statusConfig = STATUS_CONFIG[status];
  const badgeStyle =
    status === "active" ? styles.badgeActive : styles.badgeClosed;
  const badgeTextStyle =
    status === "active" ? styles.badgeTextActive : styles.badgeTextClosed;

  const handlePress = () => {
    Haptics.selectionAsync();
    navigation.navigate("Event", { eventId: id });
  };

  return (
    <Pressable onPress={handlePress}>
      {({ pressed }) => (
        <View style={[styles.card, pressed && styles.cardPressed]}>
          <View style={styles.headerRow}>
            <Text
              variant="subHeaderSmall"
              style={styles.title}
              numberOfLines={1}
            >
              {title}
            </Text>
            <View style={[styles.badge, badgeStyle]}>
              <Text variant="labelSmall" style={badgeTextStyle}>
                {statusConfig.label}
              </Text>
            </View>
          </View>

          {!!description && (
            <Text
              variant="description"
              style={styles.description}
              numberOfLines={2}
            >
              {description}
            </Text>
          )}

          <View style={styles.metaRow}>
            <Text variant="labelSmall" style={styles.metaText}>
              Created {formatDate(created_at)}
            </Text>
          </View>
        </View>
      )}
    </Pressable>
  );
};

export const EventItemSkeleton = ({ delayMs = 0 }: { delayMs?: number }) => (
  <SkeletonPulse delayMs={delayMs}>
    <View style={skeletonStyles.card}>
      <View style={skeletonStyles.headerRow}>
        <View style={[skeletonStyles.line, { width: "60%" }]} />
        <View style={skeletonStyles.badge} />
      </View>
      <View style={[skeletonStyles.line, { width: "85%" }]} />
      <View style={[skeletonStyles.line, { width: "55%" }]} />
      <View style={skeletonStyles.metaRow}>
        <View style={[skeletonStyles.line, { width: 140 }]} />
      </View>
    </View>
  </SkeletonPulse>
);

const skeletonStyles = StyleSheet.create((theme) => ({
  card: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 16,
    gap: 10,
    boxShadow: theme.colors.shadowCard,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  line: {
    height: 14,
    borderRadius: 4,
    backgroundColor: theme.colors.separator,
  },
  badge: {
    width: 58,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.separator,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
}));

const styles = StyleSheet.create((theme) => ({
  card: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 16,
    gap: 8,
    boxShadow: theme.colors.shadowCard,
  },
  cardPressed: {
    opacity: 0.75,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeActive: {
    backgroundColor: theme.colors.successMutedBg,
  },
  badgeClosed: {
    backgroundColor: theme.colors.tertiarySystemFill,
  },
  badgeTextActive: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.success,
  },
  badgeTextClosed: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.secondaryLabel,
  },
  description: {
    color: theme.colors.secondaryLabel,
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 4,
  },
  metaText: {
    color: theme.colors.tertiaryLabel,
  },
}));
