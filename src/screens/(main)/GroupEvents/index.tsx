import { ListRenderItemInfo } from "react-native";

import { FloatActionButton } from "@components/buttons/FloatActionButton";
import { EmptyList } from "@components/EmptyList";
import { ItemList } from "@components/ItemList";
import { EventItem } from "@components/items";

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

  const { data: events, refetch, isRefetching } = useGroupEvents();

  const handleAddEvent = () => {
    navigation.navigate("CreateEventModal");
  };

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
