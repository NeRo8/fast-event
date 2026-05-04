import { ListRenderItemInfo } from "react-native";

import { FloatActionButton } from "@components/buttons/FloatActionButton";
import { EmptyList } from "@components/EmptyList";
import { ItemList } from "@components/ItemList";
import { MemberItem } from "@components/items/MemberItem";

import { MembersScreenProps } from "@navigations/types";

import { useOrgMembers } from "@services/api/organizations/queries";
import { OrgMember } from "@services/api/organizations/types";

import { useOrganizationPermissionsSelector } from "@store/AppStore";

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

export const MembersScreen = ({ navigation }: MembersScreenProps) => {
  const permissions = useOrganizationPermissionsSelector();

  const { data: members, refetch, isRefetching } = useOrgMembers();

  const handleAddMember = () => navigation.navigate("CreateInvitationModal");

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
