import { ListRenderItemInfo } from "react-native";

import { FloatActionButton } from "@components/buttons/FloatActionButton";
import { EmptyList } from "@components/EmptyList";
import { ItemList } from "@components/ItemList";
import { EventItem, EventItemSkeleton } from "@components/items";
import { SkeletonList } from "@components/SkeletonList";
import { SKELETON_STAGGER_MS } from "@components/SkeletonPulse";

import { EventsScreenProps } from "@navigations/types";

import { useEvents } from "@services/api/events/queries";
import { Event } from "@services/api/events/types";
import { useGroups } from "@services/api/groups/queries";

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
  const { data: events, isLoading, refetch, isRefetching } = useEvents();
  const { data: groups, isLoading: isLoadingGroups } = useGroups();

  const hasGroups = isLoadingGroups || (groups?.length ?? 0) > 0;

  const handleAddEvent = () =>
    navigation.navigate("CreateEventModal", { showGroupSelector: true });

  if (isLoading)
    return (
      <SkeletonList
        renderItem={(i) => (
          <EventItemSkeleton delayMs={i * SKELETON_STAGGER_MS} />
        )}
      />
    );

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
      {hasGroups && <FloatActionButton onPress={handleAddEvent} />}
    </>
  );
};
