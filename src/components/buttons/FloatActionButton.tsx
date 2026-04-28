import { Pressable, StyleSheet } from "react-native";

import { colors } from "@/src/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface FloatActionButtonProps {
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
}

export const FloatActionButton = ({
  onPress,
  icon = "add-outline",
}: FloatActionButtonProps) => {
  const insets = useSafeAreaInsets();

  return (
    <Pressable
      key="add-member-button"
      accessibilityRole="button"
      accessibilityLabel="Add Member"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { bottom: insets.bottom + 10, right: 10 },
        pressed && styles.buttonPressed,
      ]}
    >
      <Ionicons name={icon} size={32} color={colors.onTint} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 60,
    width: 60,
    borderRadius: 30,
    backgroundColor: colors.tint,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: 10,
    right: 10,
    boxShadow: colors.shadowPrimaryButton,
    zIndex: 100,
    elevation: 100,
    shadowColor: colors.shadowPrimaryButton,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonPressed: {
    opacity: 0.75,
  },
});
