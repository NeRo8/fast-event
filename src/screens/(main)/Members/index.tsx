import { FloatActionButton } from "@/src/components/buttons/FloatActionButton";
import { EmptyList } from "@/src/components/EmptyList";
import { ItemList } from "@/src/components/ItemList";
import { MemberItem } from "@/src/components/items/MemberItem";
import { MembersScreenProps } from "@/src/navigations/types";
import { useOrgMembers } from "@/src/services/api/organizations/queries";
import { OrgMember } from "@/src/services/api/organizations/types";
import { useOrganizationPermissionsSelector } from "@/src/store/AppStore";
import { ListRenderItemInfo } from "react-native";

const renderItem = ({ item }: ListRenderItemInfo<OrgMember>) => (
  <MemberItem
    user={item.user}
    joined_at={item.joined_at}
    role={item.role}
    phoneNumber={item.user.phone_number}
  />
);

const keyExtractor = (item: OrgMember) => item.id.toString();

const EmptyState = () => (
  <EmptyList
    icon="people-outline"
    title="No Members"
    description="Members of this organization will appear here once they are added."
  />
);

export const MembersScreen = (_: MembersScreenProps) => {
  const permissions = useOrganizationPermissionsSelector();

  const { data: members } = useOrgMembers();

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
