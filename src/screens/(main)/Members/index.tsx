import { colors } from "@/src/constants/colors";
import { MembersScreenProps } from "@/src/navigations/types";
import { useOrgMembers } from "@/src/services/api/organizations/queries";
import { OrgMember } from "@/src/services/api/organizations/types";
import { Ionicons } from "@expo/vector-icons";
import {
  FlatList,
  ListRenderItemInfo,
  StyleSheet,
  Text,
  View,
} from "react-native";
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
    <FlatList
      data={members}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      contentInsetAdjustmentBehavior="automatic"
      style={styles.list}
      contentContainerStyle={styles.listContent}
      ListEmptyComponent={EmptyState}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: colors.tertiarySystemBackground,
  },
  listContent: {
    padding: 16,
    gap: 10,
    flexGrow: 1,
  },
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
