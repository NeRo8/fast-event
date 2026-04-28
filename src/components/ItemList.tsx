import { colors } from "@/src/constants/colors";
import { FlatList, FlatListProps, StyleSheet } from "react-native";

export const ItemList = <T,>(props: FlatListProps<T>) => (
  <FlatList
    {...props}
    style={styles.list}
    contentContainerStyle={styles.listContent}
  />
);

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: colors.tertiarySystemBackground,
  },
  listContent: {
    flexGrow: 1,
    padding: 16,
    gap: 10,
  },
});
