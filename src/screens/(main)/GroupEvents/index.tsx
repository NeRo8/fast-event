import { colors } from "@/src/constants/colors";
import { ItemList } from "@/src/components/ItemList";
import { GroupEventsScreenProps } from "@/src/navigations/types";
import { useGroupEvents } from "@/src/services/api/groups/queries";
import { GroupEvent } from "@/src/services/api/groups/types";
import { Ionicons } from "@expo/vector-icons";
import { ListRenderItemInfo, StyleSheet, Text, View } from "react-native";
import { EventItem } from "@/src/components/items";

const renderItem = ({ item }: ListRenderItemInfo<GroupEvent>) => (
  <EventItem {...item} />
);

const keyExtractor = (item: GroupEvent) => item.id.toString();

const EmptyState = () => (
  <View style={styles.emptyRoot}>
    <Ionicons name="calendar-outline" size={52} color={colors.tertiaryLabel} />
    <Text style={styles.emptyTitle}>No Events</Text>
    <Text style={styles.emptySubtitle}>
      Events for this group will appear here once they are created.
    </Text>
  </View>
);

export const GroupEventsScreen = ({ route }: GroupEventsScreenProps) => {
  const { groupId } = route.params;
  const { data: events } = useGroupEvents(groupId);

  return (
    <ItemList
      data={events}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={EmptyState}
    />
  );
};

const styles = StyleSheet.create({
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
