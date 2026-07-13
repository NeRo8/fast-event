import { Pressable, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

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
  const { theme } = useUnistyles();

  styles.useVariants({
    disabled,
    pressed: false,
  });

  return (
    <View style={styles.fieldGroup}>
      <Text variant="labelSmall" style={styles.fieldLabel}>
        {label}
      </Text>
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        onPress={onPress}
        style={({ pressed }) => {
          styles.useVariants({
            disabled,
            pressed: pressed && !disabled,
          });
          return styles.triggerRow;
        }}
      >
        {!!leftIcon && (
          <Ionicons
            name={leftIcon}
            size={20}
            color={theme.colors.tertiaryLabel}
          />
        )}
        <Text
          variant={value ? "body" : "placeholder"}
          style={styles.triggerText}
          numberOfLines={1}
        >
          {disabled ? placeholder : (value ?? placeholder)}
        </Text>
        <Ionicons
          name={rightIcon}
          size={20}
          color={theme.colors.tertiaryLabel}
        />
      </Pressable>
      {!!error && (
        <Text variant="error" style={styles.errorText}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    color: theme.colors.secondaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  triggerRow: {
    borderWidth: 1,
    borderColor: theme.colors.separator,
    flexDirection: "row",
    alignItems: "center",
    minHeight: 52,
    backgroundColor: theme.colors.secondarySystemBackground,
    borderRadius: 12,
    borderCurve: "continuous",
    paddingHorizontal: 14,
    gap: 10,
    variants: {
      disabled: {
        true: {
          opacity: 0.55,
        },
      },
      pressed: {
        true: {
          opacity: 0.92,
        },
      },
    },
  },
  triggerText: {
    flex: 1,
  },
  errorText: {
    color: theme.colors.error,
    textAlign: "center",
  },
}));
