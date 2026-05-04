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
  return (
    <Pressable
      key={value}
      onPress={onPress}
      style={[styles.optionWrapper, isSelected && styles.optionWrapperSelected]}
    >
      <Text
        variant={isSelected ? "labelMedium" : "body"}
        style={[styles.option, isSelected && styles.optionSelected]}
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
  },
  optionWrapperSelected: {
    borderColor: theme.colors.tint,
    backgroundColor: theme.colors.tint,
  },
  option: {
    color: theme.colors.secondaryLabel,
  },
  optionSelected: {
    color: theme.colors.onTint,
  },
}));
