import {
  ActivityIndicator,
  Pressable,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { StyleSheet } from "react-native-unistyles";

import { Text } from "@components/Text";

import { useRespondToEvent } from "@services/api/events/mutations";
import type { components } from "@services/api/schema.d";

import { RESPONSE_OPTIONS } from "@constants/events";

type ResponseEnum = components["schemas"]["ResponseEnum"];
type EventResponse = components["schemas"]["EventResponse"];

type ResponsePickerProps = {
  myResponse: EventResponse | undefined;
  eventId: number;
};

export const ResponsePicker = ({
  myResponse,
  eventId,
}: ResponsePickerProps) => {
  const { mutate: respond, isPending, variables } = useRespondToEvent();
  const pendingResponse = isPending ? (variables?.body.response ?? null) : null;

  const handleRespond = (response: ResponseEnum) => {
    if (isPending) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    respond({ eventId, body: { response } });
  };

  return (
    <View style={styles.section}>
      <Text variant="labelSmall" style={styles.sectionTitle}>
        Your Response
      </Text>
      <View style={styles.responseGrid}>
        {RESPONSE_OPTIONS.map((option) => {
          const isSelected = myResponse?.response === option.value;
          const isLoading = pendingResponse === option.value;

          return (
            <Pressable
              key={option.value}
              onPress={() => handleRespond(option.value)}
              disabled={isPending}
              style={({ pressed }) => [
                styles.responseOption,
                isSelected && {
                  borderColor: option.color,
                  backgroundColor: `${option.color}14`,
                },
                pressed && !isPending && styles.responseOptionPressed,
              ]}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color={option.color} />
              ) : (
                <Ionicons
                  name={option.icon}
                  size={22}
                  color={isSelected ? option.color : undefined}
                />
              )}
              <Text
                variant={isSelected ? "labelMedium" : "body"}
                style={[
                  styles.responseOptionLabel,
                  isSelected && { color: option.color, fontWeight: "600" },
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
  responseOptionPressed: {
    opacity: 0.7,
  },
  responseOptionLabel: {
    color: theme.colors.secondaryLabel,
  },
}));
