import {
  RefreshControl as RNRefreshControl,
  RefreshControlProps,
} from "react-native";

import { useUnistyles } from "react-native-unistyles";

import { colors } from "@constants/colors";

interface AppRefreshControlProps extends RefreshControlProps {}

export const RefreshControl = ({
  refreshing,
  onRefresh,
}: AppRefreshControlProps) => {
  const { theme } = useUnistyles();
  const tintColor = theme.colors.tint || colors.tint;

  return (
    <RNRefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      tintColor={tintColor}
      colors={[tintColor]}
    />
  );
};
