import { FloatActionButton } from "@/src/components/buttons/FloatActionButton";
import { EmptyList } from "@/src/components/EmptyList";
import { ItemList } from "@/src/components/ItemList";
import { MemberItem } from "@/src/components/items/MemberItem";
import { GroupMembersScreenProps } from "@/src/navigations/types";
import { useGroupMembers } from "@/src/services/api/groups/queries";
import { GroupMember } from "@/src/services/api/groups/types";
import {
  useGroupPermissionsSelector,
  useSelectedGroupIdSelector,
} from "@/src/store/AppStore";
import { ListRenderItemInfo } from "react-native";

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

export const GroupMembersScreen = (_: GroupMembersScreenProps) => {
  const groupId = useSelectedGroupIdSelector();
  const permissions = useGroupPermissionsSelector();

  const { data: members } = useGroupMembers(groupId);

  const handleAddMember = () => {
    console.log("add member");
  };

  return (
    <>
      <ItemList
        data={members}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListEmptyComponent={EmptyState}
      />
      {permissions.invite_members && (
        <FloatActionButton onPress={handleAddMember} />
      )}
    </>
  );
};
