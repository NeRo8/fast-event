import { ListRenderItemInfo } from "react-native";

import { FloatActionButton } from "@components/buttons/FloatActionButton";
import { EmptyList } from "@components/EmptyList";
import { ItemList } from "@components/ItemList";
import { GroupItem, GroupItemSkeleton } from "@components/items";
import { SkeletonList } from "@components/SkeletonList";
import { SKELETON_STAGGER_MS } from "@components/SkeletonPulse";

import { GroupsCompositeScreenProps } from "@navigations/types";

import { useGroups } from "@services/api/groups/queries";
import { Group } from "@services/api/groups/types";

import { useOrganizationPermissionsSelector } from "@store/AppStore";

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
  const { data: groups, isLoading, refetch, isRefetching } = useGroups();

  const handleAddGroup = () => navigation.navigate("CreateGroupModal");

  if (isLoading)
    return (
      <SkeletonList
        renderItem={(i) => (
          <GroupItemSkeleton delayMs={i * SKELETON_STAGGER_MS} />
        )}
      />
    );

  return (
    <>
      <ItemList
        data={groups}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListEmptyComponent={EmptyState}
        refreshing={isRefetching}
        onRefresh={refetch}
      />
      {permissions.create_group && (
        <FloatActionButton onPress={handleAddGroup} />
      )}
    </>
  );
};
