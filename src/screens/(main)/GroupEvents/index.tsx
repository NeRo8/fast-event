import { ListRenderItemInfo } from "react-native";

import { FloatActionButton } from "@components/buttons/FloatActionButton";
import { EmptyList } from "@components/EmptyList";
import { ItemList } from "@components/ItemList";
import { EventItem, EventItemSkeleton } from "@components/items";
import { SkeletonList } from "@components/SkeletonList";
import { SKELETON_STAGGER_MS } from "@components/SkeletonPulse";

import { GroupEventsCompositeScreenProps } from "@navigations/types";

import { useGroupEvents } from "@services/api/groups/queries";
import { GroupEvent } from "@services/api/groups/types";

import { useGroupPermissionsSelector } from "@store/AppStore";

const renderItem = ({ item }: ListRenderItemInfo<GroupEvent>) => (
  <EventItem {...item} />
);

const keyExtractor = (item: GroupEvent) => item.id.toString();

const EmptyState = () => (
  <EmptyList
    icon="calendar-outline"
    title="No Events"
    description="Events for this group will appear here once they are created."
  />
);

export const GroupEventsScreen = ({
  navigation,
}: GroupEventsCompositeScreenProps) => {
  const permissions = useGroupPermissionsSelector();
  const { data: events, isLoading, refetch, isRefetching } = useGroupEvents();

  const handleAddEvent = () => navigation.navigate("CreateEventModal");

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
      {permissions.create_event && (
        <FloatActionButton onPress={handleAddEvent} />
      )}
    </>
  );
};
