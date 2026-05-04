import { ListRenderItemInfo } from "react-native";

import { FloatActionButton } from "@components/buttons/FloatActionButton";
import { EmptyList } from "@components/EmptyList";
import { ItemList } from "@components/ItemList";
import { MemberItem } from "@components/items/MemberItem";

import { GroupMembersCompositeScreenProps } from "@navigations/types";

import { useGroupMembers } from "@services/api/groups/queries";
import { GroupMember } from "@services/api/groups/types";

import { useGroupPermissionsSelector } from "@store/AppStore";

const renderItem = ({ item }: ListRenderItemInfo<GroupMember>) => (
  <MemberItem
    user={item.user}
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

  const { data: members, refetch, isRefetching } = useGroupMembers();

  const handleAddMember = () => {
    navigation.navigate("AddMemeberToGroupModal");
  };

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
