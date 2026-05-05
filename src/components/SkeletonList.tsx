import { View } from "react-native";

import { StyleSheet } from "react-native-unistyles";

interface SkeletonListProps {
  count?: number;
  renderItem: (index: number) => React.ReactNode;
}

export const SkeletonList = ({ count = 5, renderItem }: SkeletonListProps) => (
  <View style={styles.container}>
    {Array.from({ length: count }, (_, i) => (
      <View key={i}>{renderItem(i)}</View>
    ))}
  </View>
);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.tertiarySystemBackground,
    padding: 16,
    gap: 10,
  },
}));
