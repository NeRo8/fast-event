import { Pressable } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

interface FloatActionButtonProps {
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
}

export const FloatActionButton = ({
  onPress,
  icon = "add-outline",
}: FloatActionButtonProps) => {
  const { theme } = useUnistyles();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <Pressable
      key="add-member-button"
      accessibilityRole="button"
      accessibilityLabel="Add new record"
      onPress={handlePress}
      style={({ pressed }) => {
        styles.useVariants({ pressed });
        return styles.button;
      }}
    >
      <Ionicons name={icon} size={32} color={theme.colors.onTint} />
    </Pressable>
  );
};

const styles = StyleSheet.create((theme, rt) => ({
  button: {
    height: 60,
    width: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.tint,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: Math.max(rt.insets.bottom, 10),
    right: 10,
    boxShadow: theme.colors.shadowPrimaryButton,
    zIndex: 100,
    elevation: 100,
    shadowColor: theme.colors.shadowPrimaryButton,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    variants: {
      pressed: {
        true: {
          opacity: 0.75,
        },
      },
    },
  },
}));
