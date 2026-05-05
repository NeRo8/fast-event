import { ListRenderItemInfo } from "react-native";

import { FloatActionButton } from "@components/buttons/FloatActionButton";
import { EmptyList } from "@components/EmptyList";
import { ItemList } from "@components/ItemList";
import { MemberItem, MemberItemSkeleton } from "@components/items";
import { SkeletonList } from "@components/SkeletonList";
import { SKELETON_STAGGER_MS } from "@components/SkeletonPulse";

import { MembersScreenProps } from "@navigations/types";

import { useOrgMembers } from "@services/api/organizations/queries";
import { OrgMember } from "@services/api/organizations/types";

import { useOrganizationPermissionsSelector } from "@store/AppStore";

const renderItem = ({ item }: ListRenderItemInfo<OrgMember>) => (
  <MemberItem
    firstName={item.user.first_name}
    lastName={item.user.last_name}
    username={item.user.username}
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
  const { data: members, isLoading, refetch, isRefetching } = useOrgMembers();

  const handleAddMember = () => navigation.navigate("CreateInvitationModal");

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
