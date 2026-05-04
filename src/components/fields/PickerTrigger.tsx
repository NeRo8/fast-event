import { Pressable, StyleSheet, Text, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { colors } from "@constants/colors";

interface PickerTriggerProps {
  label: string;
  value?: string;
  placeholder: string;
  disabled: boolean;
  error?: string | null;
  onPress: () => void;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
}

export const PickerTrigger = ({
  label,
  value,
  placeholder,
  disabled,
  error,
  onPress,
  leftIcon = "list-outline",
  rightIcon = "chevron-down",
}: PickerTriggerProps) => {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        onPress={onPress}
        style={({ pressed }) => [
          styles.triggerRow,
          disabled && styles.triggerRowDisabled,
          pressed && !disabled && styles.triggerRowPressed,
        ]}
      >
        {!!leftIcon && (
          <Ionicons name={leftIcon} size={20} color={colors.tertiaryLabel} />
        )}
        <Text
          style={[styles.triggerText, !value && styles.triggerPlaceholder]}
          numberOfLines={1}
        >
          {disabled ? placeholder : (value ?? placeholder)}
        </Text>
        <Ionicons name={rightIcon} size={20} color={colors.tertiaryLabel} />
      </Pressable>
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.secondaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  triggerRow: {
    borderWidth: 1,
    borderColor: colors.separator,
    flexDirection: "row",
    alignItems: "center",
    minHeight: 52,
    backgroundColor: colors.secondarySystemBackground,
    borderRadius: 12,
    borderCurve: "continuous",
    paddingHorizontal: 14,
    gap: 10,
  },
  triggerRowDisabled: {
    opacity: 0.55,
  },
  triggerRowPressed: {
    opacity: 0.92,
  },
  triggerText: {
    flex: 1,
    fontSize: 16,
    color: colors.label,
  },
  triggerPlaceholder: {
    color: colors.placeholderText,
  },
  errorText: {
    fontSize: 14,
    color: colors.error,
    textAlign: "center",
  },
});
