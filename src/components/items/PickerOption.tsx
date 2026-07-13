import { Pressable } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import { Text } from "@components/Text";

interface PickerOptionProps {
  label: string;
  value: string;
  isSelected: boolean;
  onPress: () => void;
}

export const PickerOption = ({
  label,
  value,
  isSelected,
  onPress,
}: PickerOptionProps) => {
  styles.useVariants({ selected: isSelected });

  return (
    <Pressable key={value} onPress={onPress} style={styles.optionWrapper}>
      <Text
        variant={isSelected ? "labelMedium" : "body"}
        style={styles.option}
      >
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create((theme) => ({
  optionWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    variants: {
      selected: {
        true: {
          borderColor: theme.colors.tint,
          backgroundColor: theme.colors.tint,
        },
      },
    },
  },
  option: {
    color: theme.colors.secondaryLabel,
    variants: {
      selected: {
        true: {
          color: theme.colors.onTint,
        },
      },
    },
  },
}));
