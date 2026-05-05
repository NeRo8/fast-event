import { ListRenderItemInfo } from "react-native";

import { FloatActionButton } from "@components/buttons/FloatActionButton";
import { EmptyList } from "@components/EmptyList";
import { ItemList } from "@components/ItemList";
import { MemberItem, MemberItemSkeleton } from "@components/items";
import { SkeletonList } from "@components/SkeletonList";
import { SKELETON_STAGGER_MS } from "@components/SkeletonPulse";

import { GroupMembersCompositeScreenProps } from "@navigations/types";

import { useGroupMembers } from "@services/api/groups/queries";
import { GroupMember } from "@services/api/groups/types";

import { useGroupPermissionsSelector } from "@store/AppStore";

const renderItem = ({ item }: ListRenderItemInfo<GroupMember>) => (
  <MemberItem
    firstName={item.user.first_name}
    lastName={item.user.last_name}
    username={item.user.username}
    joined_at={item.joined_at}
    role={item.role}
    phoneNumber={item.user.phone_number}
  />
);

const keyExtractor = (item: GroupMember) => item.id.toString();

const EmptyState = () => (
  <EmptyList
    icon="people-outline"
    title="No Members"
    description="Members of this group will appear here once they are added."
  />
);

export const GroupMembersScreen = ({
  navigation,
}: GroupMembersCompositeScreenProps) => {
  const permissions = useGroupPermissionsSelector();
  const { data: members, isLoading, refetch, isRefetching } = useGroupMembers();

  const handleAddMember = () => navigation.navigate("AddMemberToGroupModal");

  if (isLoading)
    return (
      <SkeletonList
        renderItem={(i) => (
          <MemberItemSkeleton delayMs={i * SKELETON_STAGGER_MS} />
        )}
      />
    );

  return (
    <>
      <ItemList
        data={members}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListEmptyComponent={EmptyState}
        refreshing={isRefetching}
        onRefresh={refetch}
      />
      {permissions.invite_members && (
        <FloatActionButton onPress={handleAddMember} />
      )}
    </>
  );
};
