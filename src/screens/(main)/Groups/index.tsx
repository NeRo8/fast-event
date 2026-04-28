import { FloatActionButton } from "@/src/components/buttons/FloatActionButton";
import { EmptyList } from "@/src/components/EmptyList";
import { ItemList } from "@/src/components/ItemList";
import { GroupItem } from "@/src/components/items";
import { GroupsCompositeScreenProps } from "@/src/navigations/types";
import { useGroups } from "@/src/services/api/groups/queries";
import { Group } from "@/src/services/api/groups/types";
import { useOrganizationPermissionsSelector } from "@/src/store/AppStore";
import { ListRenderItemInfo } from "react-native";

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

export const GroupsScreen = ({ navigation }: GroupsCompositeScreenProps) => {
  const permissions = useOrganizationPermissionsSelector();

  const { data: groups } = useGroups();

  const handleAddGroup = () => navigation.navigate("CreateGroupModal");

  return (
    <>
      <ItemList
        data={groups}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListEmptyComponent={EmptyState}
      />
      {permissions.create_group && (
        <FloatActionButton onPress={handleAddGroup} />
      )}
    </>
  );
};
