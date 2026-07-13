import { ActivityIndicator, Pressable, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

import { useRespondToEvent } from "@services/api/events/mutations";
import type { ResponseOption } from "@services/api/events/types";

type ResponsePickerProps = {
  options: ResponseOption[];
  selectedOptionId: number | undefined;
  eventId: number;
};

export const ResponsePicker = ({
  options,
  selectedOptionId,
  eventId,
}: ResponsePickerProps) => {
  const { theme } = useUnistyles();
  const { mutate: respond, isPending, variables } = useRespondToEvent();
  const pendingOptionId = isPending
    ? (variables?.body.response_option ?? null)
    : null;

  const handleRespond = (responseOptionId: number) => {
    if (isPending) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    respond({ eventId, body: { response_option: responseOptionId } });
  };

  if (options.length === 0) return null;

  return (
    <View style={styles.section}>
      <Text variant="labelSmall" style={styles.sectionTitle}>
        Your Response
      </Text>
      <View style={styles.responseGrid}>
        {options.map((option) => {
          const isSelected = selectedOptionId === option.id;
          const isLoading = pendingOptionId === option.id;

          return (
            <Pressable
              key={option.id}
              onPress={() => handleRespond(option.id)}
              disabled={isPending}
              style={({ pressed }) => [
                styles.responseOption,
                isSelected && styles.responseOptionSelected,
                pressed && !isPending && styles.responseOptionPressed,
              ]}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color={theme.colors.tint} />
              ) : (
                <Ionicons
                  name={
                    isSelected ? "checkmark-circle" : "ellipse-outline"
                  }
                  size={22}
                  color={isSelected ? theme.colors.tint : undefined}
                />
              )}
              <Text
                variant={isSelected ? "labelMedium" : "body"}
                style={[
                  styles.responseOptionLabel,
                  isSelected && styles.responseOptionLabelSelected,
                ]}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  section: {
    gap: 10,
  },
  sectionTitle: {
    color: theme.colors.secondaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    paddingHorizontal: 2,
  },
  responseGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  responseOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderCurve: "continuous",
    borderWidth: 1.5,
    borderColor: theme.colors.separator,
    backgroundColor: theme.colors.secondarySystemBackground,
    boxShadow: theme.colors.shadowCard,
  },
  responseOptionSelected: {
    borderColor: theme.colors.tint,
    backgroundColor: theme.colors.tintAlpha08,
  },
  responseOptionPressed: {
    opacity: 0.7,
  },
  responseOptionLabel: {
    color: theme.colors.secondaryLabel,
  },
  responseOptionLabelSelected: {
    color: theme.colors.tint,
    fontWeight: "600",
  },
}));
