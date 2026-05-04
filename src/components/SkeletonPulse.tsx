import { type ReactNode } from "react";

import { type StyleProp, type ViewStyle } from "react-native";

import Animated from "react-native-reanimated";

import { useSkeletonPulseStyle } from "@utils/skeletonPulse";

export {
  SKELETON_PULSE_DURATION_MS,
  SKELETON_PULSE_MIN_OPACITY,
  SKELETON_STAGGER_MS,
  startSkeletonPulse,
  useSkeletonPulseStyle,
} from "@utils/skeletonPulse";

type SkeletonPulseProps = {
  /** Stagger vs siblings; multiplied index pattern: `index * SKELETON_STAGGER_MS`. */
  delayMs?: number;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

/**
 * Wraps static skeleton placeholders with the app-wide opacity pulse (`useSkeletonPulseStyle`).
 */
export const SkeletonPulse = ({
  delayMs = 0,
  style,
  children,
}: SkeletonPulseProps) => {
  const pulseStyle = useSkeletonPulseStyle(delayMs);
  return (
    <Animated.View style={[pulseStyle, style]}>{children}</Animated.View>
  );
};
