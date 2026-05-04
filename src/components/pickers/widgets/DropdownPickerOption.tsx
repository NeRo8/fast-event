import { Pressable, Text } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

interface DropdownPickerOptionProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
}

export const DropdownPickerOption = ({
  label,
  isSelected,
  onPress,
}: DropdownPickerOptionProps) => {
  const { theme } = useUnistyles();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.optionRow,
        pressed && styles.optionRowPressed,
        isSelected && styles.optionRowSelected,
      ]}
    >
      <Text
        style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}
        numberOfLines={2}
      >
        {label}
      </Text>
      {isSelected && (
        <Ionicons name="checkmark" size={22} color={theme.colors.tint} />
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create((theme) => ({
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderCurve: "continuous",
    gap: 10,
  },
  optionRowPressed: {
    backgroundColor: theme.colors.secondarySystemBackground,
  },
  optionRowSelected: {
    backgroundColor: theme.colors.secondarySystemBackground,
  },
  optionLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    color: theme.colors.label,
  },
  optionLabelSelected: {
    color: theme.colors.label,
  },
}));
