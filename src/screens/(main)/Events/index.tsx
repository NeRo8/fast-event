import { EmptyList } from "@/src/components/EmptyList";
import { ItemList } from "@/src/components/ItemList";
import { EventsScreenProps } from "@/src/navigations/types";
import { useEvents } from "@/src/services/api/events/queries";
import { Event } from "@/src/services/api/events/types";
import { ListRenderItemInfo } from "react-native";
import { EventItem } from "@/src/components/items";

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

export const EventsScreen = (_: EventsScreenProps) => {
  const { data: events } = useEvents();

  return (
    <ItemList
      data={events}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={EmptyState}
    />
  );
};
