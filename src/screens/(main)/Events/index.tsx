import { ListRenderItemInfo } from "react-native";

import { FloatActionButton } from "@components/buttons/FloatActionButton";
import { EmptyList } from "@components/EmptyList";
import { ItemList } from "@components/ItemList";
import { EventItem } from "@components/items";

import { EventsScreenProps } from "@navigations/types";

import { useEvents } from "@services/api/events/queries";
import { Event } from "@services/api/events/types";

const keyExtractor = (item: Event) => item.id.toString();

const EmptyState = () => (
  <EmptyList
    icon="calendar-outline"
    title="No Events"
    description="Events will appear here once they are created."
  />
);

const renderItem = ({ item }: ListRenderItemInfo<Event>) => (
  <EventItem {...item} />
);

export const EventsScreen = ({ navigation }: EventsScreenProps) => {
  const { data: events, refetch, isRefetching } = useEvents();

  const handleAddEvent = () =>
    navigation.navigate("CreateEventModal", { showGroupSelector: true });

  return (
    <>
      <ItemList
        data={events}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListEmptyComponent={EmptyState}
        refreshing={isRefetching}
        onRefresh={refetch}
      />
      <FloatActionButton onPress={handleAddEvent} />
    </>
  );
};
