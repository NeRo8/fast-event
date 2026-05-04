import { useEffect } from "react";

import {
  Easing,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

export const SKELETON_PULSE_DURATION_MS = 700;
export const SKELETON_PULSE_MIN_OPACITY = 0.4;
/** Stagger between sibling skeleton blocks (matches `SkeletonList`). */
export const SKELETON_STAGGER_MS = 120;

export function startSkeletonPulse(
  opacity: SharedValue<number>,
  delayMs: number,
): void {
  opacity.value = withDelay(
    delayMs,
    withRepeat(
      withTiming(SKELETON_PULSE_MIN_OPACITY, {
        duration: SKELETON_PULSE_DURATION_MS,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    ),
  );
}

/** Shared opacity pulse for skeleton placeholders (see `@components/SkeletonPulse`). */
export function useSkeletonPulseStyle(delayMs: number) {
  const opacity = useSharedValue(1);

  useEffect(() => {
    startSkeletonPulse(opacity, delayMs);
  }, [delayMs, opacity]);

  return useAnimatedStyle(() => ({ opacity: opacity.value }));
}
