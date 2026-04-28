import { colors } from "@/src/constants/colors";
import { GlobalNativeStackNavigationProp } from "@/src/navigations/types";
import { Event } from "@/src/services/api/events/types";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { Pressable, StyleSheet, Text, View } from "react-native";

const STATUS_CONFIG = {
  active: { label: "Active" },
  closed: { label: "Closed" },
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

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
            <Text style={styles.title} numberOfLines={1}>
              {title}
            </Text>
            <View style={[styles.badge, badgeStyle]}>
              <Text style={[styles.badgeText, badgeTextStyle]}>
                {statusConfig.label}
              </Text>
            </View>
          </View>

          {!!description && (
            <Text style={styles.description} numberOfLines={2}>
              {description}
            </Text>
          )}

          <View style={styles.metaRow}>
            <Text style={styles.metaText}>
              Created {formatDate(created_at)}
            </Text>
          </View>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 16,
    gap: 8,
    boxShadow: colors.shadowCard,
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
    fontSize: 16,
    fontWeight: "600",
    color: colors.label,
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeActive: {
    backgroundColor: colors.successMutedBg,
  },
  badgeClosed: {
    backgroundColor: colors.tertiarySystemFill,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  badgeTextActive: {
    color: colors.success,
  },
  badgeTextClosed: {
    color: colors.secondaryLabel,
  },
  description: {
    fontSize: 14,
    color: colors.secondaryLabel,
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: colors.secondaryLabel,
  },
});
