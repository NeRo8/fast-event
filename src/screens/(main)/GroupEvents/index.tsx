import { FloatActionButton } from "@/src/components/buttons/FloatActionButton";
import { EmptyList } from "@/src/components/EmptyList";
import { ItemList } from "@/src/components/ItemList";
import { EventItem } from "@/src/components/items";
import { GroupEventsScreenProps } from "@/src/navigations/types";
import { useGroupEvents } from "@/src/services/api/groups/queries";
import { GroupEvent } from "@/src/services/api/groups/types";
import {
  useGroupPermissionsSelector,
  useSelectedGroupIdSelector,
} from "@/src/store/AppStore";
import { ListRenderItemInfo } from "react-native";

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

export const GroupEventsScreen = (_: GroupEventsScreenProps) => {
  const groupId = useSelectedGroupIdSelector();
  const permissions = useGroupPermissionsSelector();

  const { data: events } = useGroupEvents(groupId);

  const handleAddEvent = () => {
    console.log("add event");
  };

  return (
    <>
      <ItemList
        data={events}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListEmptyComponent={EmptyState}
      />
      {permissions.create_event && (
        <FloatActionButton onPress={handleAddEvent} />
      )}
    </>
  );
};
