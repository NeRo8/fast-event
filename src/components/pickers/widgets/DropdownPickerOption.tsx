import { Pressable, StyleSheet, Text } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { colors } from "@constants/colors";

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
      {isSelected && <Ionicons name="checkmark" size={22} color={colors.tint} />}
    </Pressable>
  );
};

const styles = StyleSheet.create({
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
    backgroundColor: colors.secondarySystemBackground,
  },
  optionRowSelected: {
    backgroundColor: colors.secondarySystemBackground,
  },
  optionLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    color: colors.label,
  },
  optionLabelSelected: {
    color: colors.label,
  },
});
