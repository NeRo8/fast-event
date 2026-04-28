import { EmptyList } from "@/src/components/EmptyList";
import { ItemList } from "@/src/components/ItemList";
import { GroupsScreenProps } from "@/src/navigations/types";
import { useGroups } from "@/src/services/api/groups/queries";
import { Group } from "@/src/services/api/groups/types";
import { ListRenderItemInfo } from "react-native";
import { GroupItem } from "@/src/components/items";

const keyExtractor = (item: Group) => item.id.toString();

const renderItem = ({ item }: ListRenderItemInfo<Group>) => (
  <GroupItem {...item} />
);

const EmptyState = () => (
  <EmptyList
    icon="people-outline"
    title="No Groups"
    description="Groups for this organization will appear here once they are created."
  />
);

export const GroupsScreen = (_: GroupsScreenProps) => {
  const { data: groups } = useGroups();

  return (
    <ItemList
      data={groups}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={EmptyState}
    />
  );
};
