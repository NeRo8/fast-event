import { View } from "react-native";

import Animated from "react-native-reanimated";
import { StyleSheet } from "react-native-unistyles";

import {
  SKELETON_STAGGER_MS,
  useSkeletonPulseStyle,
} from "@components/SkeletonPulse";

interface SkeletonItemProps {
  index: number;
  renderItem: () => React.ReactNode;
}

const SkeletonItem = ({ index, renderItem }: SkeletonItemProps) => {
  const pulseStyle = useSkeletonPulseStyle(index * SKELETON_STAGGER_MS);

  return <Animated.View style={pulseStyle}>{renderItem()}</Animated.View>;
};

interface SkeletonListProps {
  count?: number;
  renderItem: () => React.ReactNode;
}

export const SkeletonList = ({ count = 5, renderItem }: SkeletonListProps) => (
  <View style={styles.container}>
    {Array.from({ length: count }, (_, i) => (
      <SkeletonItem key={i} index={i} renderItem={renderItem} />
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
