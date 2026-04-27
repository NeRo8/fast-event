import { useEvents } from "@/src/services/api/events/queries";
import { Event } from "@/src/services/api/events/types";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { FlatList, ListRenderItemInfo, PlatformColor, Text, View } from "react-native";
import { EventItem } from "./widgets/EventItem";

const keyExtractor = (item: Event) => item.id.toString();

const EmptyState = () => (
  <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12, paddingTop: 80 }}>
    <Ionicons name="calendar-outline" size={52} color={PlatformColor("tertiaryLabel") as any} />
    <Text style={{ fontSize: 17, fontWeight: "600", color: PlatformColor("secondaryLabel") }}>
      No Events
    </Text>
    <Text style={{ fontSize: 15, color: PlatformColor("tertiaryLabel"), textAlign: "center" }}>
      Events will appear here once they are created.
    </Text>
  </View>
);

export const EventsScreen = () => {
  const { data: events } = useEvents();
  const router = useRouter();

  const renderItem = ({ item }: ListRenderItemInfo<Event>) => (
    <EventItem {...item} onPress={() => router.push(`/(main)/events/${item.id}` as any)} />
  );

  return (
    <View style={{ flex: 1, backgroundColor: PlatformColor("systemBackground") }}>
      <FlatList
        data={events}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ padding: 16, gap: 10 }}
        ListEmptyComponent={EmptyState}
      />
    </View>
  );
};
