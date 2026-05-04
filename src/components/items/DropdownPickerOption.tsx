import { Pressable } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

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
        isSelected && styles.optionRowSelected,
        pressed && styles.optionRowPressed,
      ]}
    >
      <Text
        variant="body"
        style={[
          styles.optionLabel,
          { color: isSelected ? theme.colors.tint : theme.colors.label },
        ]}
        numberOfLines={2}
      >
        {label}
      </Text>
      {isSelected && (
        <Ionicons name="checkmark-circle" size={22} color={theme.colors.tint} />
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
    borderWidth: 1,
    borderColor: theme.colors.separator,
  },
  optionRowSelected: {
    backgroundColor: theme.colors.tintAlpha08,
  },
  optionRowPressed: {
    backgroundColor: theme.colors.secondarySystemBackground,
  },
  optionLabel: {
    flex: 1,
    fontWeight: "500",
  },
}));
