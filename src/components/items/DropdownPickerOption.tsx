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

  styles.useVariants({
    selected: isSelected,
    pressed: false,
  });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      onPress={onPress}
      style={({ pressed }) => {
        styles.useVariants({
          selected: isSelected,
          pressed,
        });
        return styles.optionRow;
      }}
    >
      <Text variant="body" style={styles.optionLabel} numberOfLines={2}>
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
    variants: {
      selected: {
        true: {
          backgroundColor: theme.colors.tintAlpha08,
        },
      },
      pressed: {
        true: {
          backgroundColor: theme.colors.secondarySystemBackground,
        },
      },
    },
  },
  optionLabel: {
    flex: 1,
    fontWeight: "500",
    color: theme.colors.label,
    variants: {
      selected: {
        true: {
          color: theme.colors.tint,
        },
      },
    },
  },
}));
