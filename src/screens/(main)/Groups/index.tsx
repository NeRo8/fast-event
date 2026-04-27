import { colors } from "@/src/constants/colors";
import { useGroups } from "@/src/services/api/groups/queries";
import { Group } from "@/src/services/api/groups/types";
import { Ionicons } from "@expo/vector-icons";
import {
  FlatList,
  ListRenderItemInfo,
  StyleSheet,
  Text,
  View,
} from "react-native";

const keyExtractor = (item: Group) => item.id.toString();

const EmptyState = () => (
  <View style={styles.emptyRoot}>
    <Ionicons name="people-outline" size={52} color={colors.tertiaryLabel} />
    <Text style={styles.emptyTitle}>No Groups</Text>
    <Text style={styles.emptySubtitle}>
      Groups for this organization will appear here once they are created.
    </Text>
  </View>
);

const renderItem = ({ item }: ListRenderItemInfo<Group>) => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>{item.name}</Text>
    {!!item.description && (
      <Text style={styles.cardDescription} selectable>
        {item.description}
      </Text>
    )}
  </View>
);

export const GroupsScreen = () => {
  const { data: groups } = useGroups();

  return (
    <View style={styles.screen}>
      <FlatList
        data={groups}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={EmptyState}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.systemBackground,
  },
  listContent: {
    padding: 16,
    gap: 10,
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
  },
  card: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderCurve: "continuous",
    backgroundColor: colors.secondarySystemGroupedBackground,
    gap: 4,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.label,
  },
  cardDescription: {
    fontSize: 15,
    color: colors.secondaryLabel,
  },
});
