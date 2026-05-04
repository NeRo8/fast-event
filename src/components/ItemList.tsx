import { FlatList, FlatListProps } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import { RefreshControl } from "@components/RefreshControl";

const noop = () => {};

export const ItemList = <T,>({
  style,
  contentContainerStyle,
  refreshing,
  onRefresh,
  ...rest
}: FlatListProps<T>) => {
  return (
    <FlatList
      {...rest}
      style={[styles.list, style]}
      contentContainerStyle={[styles.listContent, contentContainerStyle]}
      refreshControl={
        <RefreshControl
          refreshing={refreshing || false}
          onRefresh={onRefresh || noop}
        />
      }
    />
  );
};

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
