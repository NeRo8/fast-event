import { FlatList, FlatListProps } from "react-native";

import { StyleSheet } from "react-native-unistyles";

export const ItemList = <T,>(props: FlatListProps<T>) => (
  <FlatList
    {...props}
    style={styles.list}
    contentContainerStyle={styles.listContent}
  />
);

const styles = StyleSheet.create((theme) => ({
  list: {
    flex: 1,
    backgroundColor: theme.colors.tertiarySystemBackground,
  },
  listContent: {
    flexGrow: 1,
    padding: 16,
    gap: 10,
  },
}));
