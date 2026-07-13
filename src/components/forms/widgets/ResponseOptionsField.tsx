import { Pressable, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

import { useResponseOptions } from "@services/api/response-options/queries";

interface ResponseOptionsFieldProps {
  value: number[];
  onChange: (value: number[]) => void;
  error?: string;
}

interface ResponseOptionChipProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
}

const ResponseOptionChip = ({
  label,
  isSelected,
  onPress,
}: ResponseOptionChipProps) => {
  const { theme } = useUnistyles();

  styles.useVariants({
    selected: isSelected,
    pressed: false,
  });

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => {
        styles.useVariants({
          selected: isSelected,
          pressed,
        });
        return styles.chip;
      }}
    >
      {isSelected && (
        <Ionicons name="checkmark" size={14} color={theme.colors.tint} />
      )}
      <Text variant="body" style={styles.chipLabel}>
        {label}
      </Text>
    </Pressable>
  );
};

export const ResponseOptionsField = ({
  value,
  onChange,
  error,
}: ResponseOptionsFieldProps) => {
  const { data: options = [] } = useResponseOptions();

  const toggleOption = (optionId: number) => {
    Haptics.selectionAsync();
    onChange(
      value.includes(optionId)
        ? value.filter((id) => id !== optionId)
        : [...value, optionId],
    );
  };

  return (
    <View style={styles.wrapper}>
      <Text variant="labelMedium">Response options</Text>
      {options.length === 0 ? (
        <Text variant="description" style={styles.emptyText}>
          No response options in this organization yet.
        </Text>
      ) : (
        <View style={styles.grid}>
          {options.map((option) => (
            <ResponseOptionChip
              key={option.id}
              label={option.label}
              isSelected={value.includes(option.id)}
              onPress={() => toggleOption(option.id)}
            />
          ))}
        </View>
      )}
      {!!error && (
        <Text variant="labelSmall" style={styles.error}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  wrapper: {
    gap: 8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderCurve: "continuous",
    borderWidth: 1.5,
    borderColor: theme.colors.separator,
    backgroundColor: theme.colors.secondarySystemBackground,
    variants: {
      selected: {
        true: {
          borderColor: theme.colors.tint,
          backgroundColor: theme.colors.tintAlpha08,
        },
      },
      pressed: {
        true: {
          opacity: 0.7,
        },
      },
    },
  },
  chipLabel: {
    color: theme.colors.secondaryLabel,
    variants: {
      selected: {
        true: {
          color: theme.colors.tint,
          fontWeight: 600,
        },
      },
    },
  },
  emptyText: {
    color: theme.colors.tertiaryLabel,
  },
  error: {
    color: theme.colors.error,
  },
}));
