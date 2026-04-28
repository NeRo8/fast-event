import { colors } from "@/src/constants/colors";
import { ItemList } from "@/src/components/ItemList";
import { GroupsScreenProps } from "@/src/navigations/types";
import { useGroups } from "@/src/services/api/groups/queries";
import { Group } from "@/src/services/api/groups/types";
import { Ionicons } from "@expo/vector-icons";
import { ListRenderItemInfo, StyleSheet, Text, View } from "react-native";
import { GroupItem } from "@/src/components/items";

const keyExtractor = (item: Group) => item.id.toString();

const renderItem = ({ item }: ListRenderItemInfo<Group>) => (
  <GroupItem {...item} />
);

const EmptyState = () => (
  <View style={styles.emptyRoot}>
    <Ionicons name="people-outline" size={52} color={colors.tertiaryLabel} />
    <Text style={styles.emptyTitle}>No Groups</Text>
    <Text style={styles.emptySubtitle}>
      Groups for this organization will appear here once they are created.
    </Text>
  </View>
);

export const GroupsScreen = (_: GroupsScreenProps) => {
  const { data: groups } = useGroups();

  return (
    <ItemList
      data={groups}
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
  },
});
