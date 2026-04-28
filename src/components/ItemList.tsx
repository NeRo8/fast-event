import { colors } from "@/src/constants/colors";
import { ComponentType } from "react";
import { FlatList, ListRenderItem, StyleSheet } from "react-native";

interface ItemListProps<T> {
  data: T[] | undefined;
  renderItem: ListRenderItem<T>;
  keyExtractor: (item: T) => string;
  ListEmptyComponent: ComponentType;
}

export const ItemList = <T,>({
  data,
  renderItem,
  keyExtractor,
  ListEmptyComponent,
}: ItemListProps<T>) => (
  <FlatList
    data={data}
    renderItem={renderItem}
    keyExtractor={keyExtractor}
    contentInsetAdjustmentBehavior="automatic"
    style={styles.list}
    contentContainerStyle={styles.listContent}
    ListEmptyComponent={ListEmptyComponent}
  />
);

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
});
