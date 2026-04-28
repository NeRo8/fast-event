import { colors } from "@/src/constants/colors";
import { EventsScreenProps } from "@/src/navigations/types";
import { useEvents } from "@/src/services/api/events/queries";
import { Event } from "@/src/services/api/events/types";
import { Ionicons } from "@expo/vector-icons";
import {
  FlatList,
  ListRenderItemInfo,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { EventItem } from "./widgets/EventItem";

const keyExtractor = (item: Event) => item.id.toString();

const EmptyState = () => (
  <View style={styles.emptyRoot}>
    <Ionicons name="calendar-outline" size={52} color={colors.tertiaryLabel} />
    <Text style={styles.emptyTitle}>No Events</Text>
    <Text style={styles.emptySubtitle}>
      Events will appear here once they are created.
    </Text>
  </View>
);

const renderItem = ({ item }: ListRenderItemInfo<Event>) => (
  <EventItem {...item} />
);

export const EventsScreen = (_: EventsScreenProps) => {
  const { data: events } = useEvents();

  return (
    <View style={styles.screen}>
      <FlatList
        data={events}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={EmptyState}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.systemBackground,
  },
  listContent: {
    padding: 16,
    gap: 10,
  },
  emptyRoot: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingTop: 80,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.secondaryLabel,
  },
  emptySubtitle: {
    fontSize: 15,
    color: colors.tertiaryLabel,
    textAlign: "center",
  },
});
