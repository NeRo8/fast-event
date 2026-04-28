import { colors } from "@/src/constants/colors";
import { ItemList } from "@/src/components/ItemList";
import { GroupMembersScreenProps } from "@/src/navigations/types";
import { useGroupMembers } from "@/src/services/api/groups/queries";
import { GroupMember } from "@/src/services/api/groups/types";
import { Ionicons } from "@expo/vector-icons";
import { ListRenderItemInfo, StyleSheet, Text, View } from "react-native";
import { MemberItem } from "./widgets/MemberItem";

const renderItem = ({ item }: ListRenderItemInfo<GroupMember>) => (
  <MemberItem {...item} />
);

const keyExtractor = (item: GroupMember) => item.id.toString();

const EmptyState = () => (
  <View style={styles.emptyRoot}>
    <Ionicons name="people-outline" size={52} color={colors.tertiaryLabel} />
    <Text style={styles.emptyTitle}>No Members</Text>
    <Text style={styles.emptySubtitle}>
      Members of this group will appear here once they are added.
    </Text>
  </View>
);

export const GroupMembersScreen = ({ route }: GroupMembersScreenProps) => {
  const { groupId } = route.params;
  const { data: members } = useGroupMembers(groupId);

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
