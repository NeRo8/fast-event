import { colors } from "@/src/constants/colors";
import { ItemList } from "@/src/components/ItemList";
import { MembersScreenProps } from "@/src/navigations/types";
import { useOrgMembers } from "@/src/services/api/organizations/queries";
import { OrgMember } from "@/src/services/api/organizations/types";
import { Ionicons } from "@expo/vector-icons";
import { ListRenderItemInfo, StyleSheet, Text, View } from "react-native";
import { MemberItem } from "./widgets/MemberItem";

const renderItem = ({ item }: ListRenderItemInfo<OrgMember>) => (
  <MemberItem {...item} />
);

const keyExtractor = (item: OrgMember) => item.id.toString();

const EmptyState = () => (
  <View style={styles.emptyRoot}>
    <Ionicons name="people-outline" size={52} color={colors.tertiaryLabel} />
    <Text style={styles.emptyTitle}>No Members</Text>
    <Text style={styles.emptySubtitle}>
      Members of this organization will appear here once they are added.
    </Text>
  </View>
);

export const MembersScreen = (_: MembersScreenProps) => {
  const { data: members } = useOrgMembers();

  return (
    <ItemList
      data={members}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={EmptyState}
    />
  );
};

const styles = StyleSheet.create({
  emptyRoot: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingTop: 80,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.secondaryLabel,
  },
  emptySubtitle: {
    fontSize: 15,
    color: colors.tertiaryLabel,
    textAlign: "center",
    paddingHorizontal: 32,
  },
});
