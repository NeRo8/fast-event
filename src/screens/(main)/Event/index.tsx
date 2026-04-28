import { colors } from "@/src/constants/colors";
import { EventScreenProps } from "@/src/navigations/types";
import { useRespondToEvent } from "@/src/services/api/events/mutations";
import { useEvent } from "@/src/services/api/events/queries";
import { useProfile } from "@/src/services/api/profile/queries";
import { components } from "@/src/services/api/schema.d";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ResponseEnum = components["schemas"]["ResponseEnum"];
type EventResponse = components["schemas"]["EventResponse"];

const RESPONSE_OPTIONS: {
  value: ResponseEnum;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}[] = [
  {
    value: "arrivingNow",
    label: "Arriving now",
    icon: "flash",
    color: "#34C759",
  },
  { value: "onMyWay", label: "On my way", icon: "walk", color: "#007AFF" },
  {
    value: "willArriveInAHour",
    label: "In an hour",
    icon: "time-outline",
    color: "#FF9500",
  },
  {
    value: "willArriveInALongTime",
    label: "Later",
    icon: "hourglass-outline",
    color: "#8E8E93",
  },
  {
    value: "reject",
    label: "Reject",
    icon: "close-circle-outline",
    color: "#FF3B30",
  },
];

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const getUserInitials = (user: EventResponse["user"]) => {
  const first = user.first_name?.[0] ?? "";
  const last = user.last_name?.[0] ?? "";
  return (first + last).toUpperCase() || user.username[0].toUpperCase();
};

const ResponseRow = ({ item }: { item: EventResponse }) => {
  const cfg = RESPONSE_OPTIONS.find((o) => o.value === item.response)!;
  return (
    <View style={styles.responseRow}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{getUserInitials(item.user)}</Text>
      </View>
      <View style={styles.responseInfo}>
        <Text style={styles.responseName}>
          {item.user.first_name && item.user.last_name
            ? `${item.user.first_name} ${item.user.last_name}`
            : item.user.username}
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

export const EventScreen = ({ route }: EventScreenProps) => {
  const { eventId } = route.params;
  const { data: event } = useEvent(eventId);
  const { data: profile } = useProfile();
  const { mutate: respond, isPending, variables } = useRespondToEvent();
  const insets = useSafeAreaInsets();

  if (!event) return null;

  const isActive = event.status === "active";
  const responses = event.responses ?? [];
  const myResponse = responses.find((r) => r.user.id === profile?.id);
  const pendingResponse = isPending ? variables?.body.response : null;

  const handleRespond = (response: ResponseEnum) => {
    if (isPending) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    respond({ eventId, body: { response } });
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: insets.bottom + 24 },
      ]}
      contentInsetAdjustmentBehavior="automatic"
    >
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
            color={colors.tertiaryLabel}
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
              color={colors.tertiaryLabel}
            />
            <Text style={styles.metaText}>
              Closed {formatDate(event.closed_at)}
            </Text>
          </View>
        )}
      </View>

      {isActive && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Response</Text>
          <View style={styles.responseGrid}>
            {RESPONSE_OPTIONS.map((option) => {
              const isSelected = myResponse?.response === option.value;
              const isLoading = pendingResponse === option.value;

              return (
                <Pressable
                  key={option.value}
                  onPress={() => handleRespond(option.value)}
                  disabled={isPending}
                  style={({ pressed }) => [
                    styles.responseOption,
                    isSelected && {
                      borderColor: option.color,
                      backgroundColor: `${option.color}14`,
                    },
                    pressed && !isPending && styles.responseOptionPressed,
                  ]}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color={option.color} />
                  ) : (
                    <Ionicons
                      name={option.icon}
                      size={22}
                      color={isSelected ? option.color : colors.secondaryLabel}
                    />
                  )}
                  <Text
                    style={[
                      styles.responseOptionLabel,
                      isSelected && { color: option.color, fontWeight: "600" },
                    ]}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Responses{responses.length > 0 ? ` · ${responses.length}` : ""}
        </Text>

        {responses.length === 0 ? (
          <View style={styles.emptyResponses}>
            <Ionicons
              name="chatbubble-outline"
              size={36}
              color={colors.tertiaryLabel}
            />
            <Text style={styles.emptyText}>No responses yet</Text>
          </View>
        ) : (
          <View style={styles.responseList}>
            {responses.map((r) => (
              <ResponseRow key={r.id} item={r} />
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.systemBackground,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  headerCard: {
    backgroundColor: colors.secondarySystemBackground,
    borderRadius: 16,
    borderCurve: "continuous",
    padding: 18,
    gap: 10,
    boxShadow: colors.shadowCard,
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
    color: colors.label,
    lineHeight: 26,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 2,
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
    fontSize: 15,
    color: colors.secondaryLabel,
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    fontSize: 13,
    color: colors.tertiaryLabel,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.secondaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    paddingHorizontal: 2,
  },
  responseGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  responseOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderCurve: "continuous",
    borderWidth: 1.5,
    borderColor: colors.separator,
    backgroundColor: colors.secondarySystemBackground,
    boxShadow: colors.shadowCard,
  },
  responseOptionPressed: {
    opacity: 0.7,
  },
  responseOptionLabel: {
    fontSize: 14,
    color: colors.secondaryLabel,
  },
  emptyResponses: {
    alignItems: "center",
    paddingVertical: 32,
    gap: 10,
  },
  emptyText: {
    fontSize: 15,
    color: colors.tertiaryLabel,
  },
  responseList: {
    backgroundColor: colors.secondarySystemBackground,
    borderRadius: 16,
    borderCurve: "continuous",
    overflow: "hidden",
    boxShadow: colors.shadowCard,
  },
  responseRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.separator,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.tint,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.onTint,
  },
  responseInfo: {
    flex: 1,
    gap: 3,
  },
  responseName: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.label,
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
});
