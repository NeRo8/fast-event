import { TextInput, TextInputProps, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

interface InputProps extends TextInputProps {
  icon?: keyof typeof Ionicons.glyphMap;
  label: string;
  error?: string | null;
}

export const Input = ({ label, icon, error, ...props }: InputProps) => {
  const { theme } = useUnistyles();

  styles.useVariants({ disabled: props.editable === false });

  return (
    <View style={styles.fieldGroup}>
      <Text variant="labelSmall" style={styles.fieldLabel}>
        {label}
      </Text>
      <View style={styles.inputRow}>
        {!!icon && (
          <Ionicons name={icon} size={20} color={theme.colors.tertiaryLabel} />
        )}
        <TextInput
          {...props}
          autoCapitalize="none"
          placeholderTextColor={theme.colors.placeholderText}
          style={[styles.input, props.style]}
        />
      </View>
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
  inputRow: {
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
          opacity: 0.5,
        },
      },
    },
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.label,
  },
  errorText: {
    color: theme.colors.error,
    textAlign: "center",
  },
}));
