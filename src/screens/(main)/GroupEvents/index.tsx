import { colors } from "@/src/constants/colors";
import { GroupEventsScreenProps } from "@/src/navigations/types";
import { useGroupEvents } from "@/src/services/api/groups/queries";
import { GroupEvent } from "@/src/services/api/groups/types";
import { Ionicons } from "@expo/vector-icons";
import {
  FlatList,
  ListRenderItemInfo,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { EventItem } from "../Events/widgets/EventItem";

const renderItem = ({ item }: ListRenderItemInfo<GroupEvent>) => {
  return <EventItem {...item} />;
};

const EmptyState = () => {
  return (
    <View style={styles.emptyRoot}>
      <Ionicons
        name="calendar-outline"
        size={52}
        color={colors.tertiaryLabel}
      />
      <Text style={styles.emptyTitle}>No events</Text>
      <Text style={styles.emptySubtitle}>No events</Text>
    </View>
  );
};

const keyExtractor = (item: GroupEvent) => item.id.toString();

export const GroupEventsScreen = ({ route }: GroupEventsScreenProps) => {
  const { groupId } = route.params;

  const { data: events } = useGroupEvents(groupId);

  return (
    <FlatList
      data={events}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      contentInsetAdjustmentBehavior="automatic"
      style={styles.listStyle}
      contentContainerStyle={styles.listContent}
      ListEmptyComponent={EmptyState}
    />
  );
};

const styles = StyleSheet.create({
  listStyle: {
    flex: 1,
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
