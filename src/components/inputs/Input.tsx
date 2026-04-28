import { colors } from "@/src/constants/colors";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

interface InputProps extends TextInputProps {
  icon?: keyof typeof Ionicons.glyphMap;
  label: string;
  error?: string | null;
}

export const Input = ({ label, icon, error, ...props }: InputProps) => {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputRow}>
        {!!icon && (
          <Ionicons name={icon} size={20} color={colors.tertiaryLabel} />
        )}
        <TextInput
          {...props}
          autoCapitalize="none"
          placeholderTextColor={colors.placeholderText}
          style={[styles.input, props.style]}
        />
      </View>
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
  inputRow: {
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
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.label,
  },
  errorText: {
    fontSize: 14,
    color: "#FF3B30",
    textAlign: "center",
  },
});
