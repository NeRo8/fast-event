import { ListRenderItemInfo } from "react-native";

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
