import { Alert, ListRenderItemInfo, Pressable, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { EmptyList } from "@components/EmptyList";
import { ItemList } from "@components/ItemList";
import { EventResponseItem } from "@components/items/EventResponseItem";
import { Text } from "@components/Text";

import { EventScreenProps } from "@navigations/types";

import { useCloseEvent } from "@services/api/events/mutations";
import { useEvent, useEventResponses } from "@services/api/events/queries";
import type { EventResponse } from "@services/api/events/types";
import { useProfile } from "@services/api/profile/queries";

import { EventDetailSkeleton } from "./widgets/EventDetailSkeleton";
import { EventHeaderCard } from "./widgets/EventHeaderCard";
import { ResponsePicker } from "./widgets/ResponsePicker";

const EmptyState = () => (
  <EmptyList
    icon="chatbubble-outline"
    title="No responses yet"
    description="Be the first to respond to this event"
  />
);

export const EventScreen = ({ route }: EventScreenProps) => {
  const { eventId } = route.params;
  const { theme } = useUnistyles();
  const { data: event, refetch, isRefetching } = useEvent(eventId);
  const {
    data: responses,
    refetch: refetchResponses,
    isRefetching: isRefetchingResponses,
  } = useEventResponses(eventId);
  const { data: profile } = useProfile();
  const { mutate: closeEvent, isPending: isClosing } = useCloseEvent();

  const myResponse = responses?.find((r) => r.user.id === profile?.id);

  if (!event) return <EventDetailSkeleton />;

  const isOpen = event.status === "open";

  const getResponseLabel = (responseOptionId: number) =>
    event.response_options.find((option) => option.id === responseOptionId)
      ?.label ?? "Unknown";

  const renderItem = ({ item }: ListRenderItemInfo<EventResponse>) => (
    <EventResponseItem
      response={item}
      responseLabel={getResponseLabel(item.response_option)}
    />
  );

  const handleRefresh = () => {
    refetch();
    refetchResponses();
  };

  const handleCloseEvent = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      "Close event",
      "The event will stop accepting responses. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Close event",
          style: "destructive",
          onPress: () => closeEvent(eventId),
        },
      ],
    );
  };

  return (
    <ItemList
      data={responses}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderItem}
      refreshing={isRefetching || isRefetchingResponses}
      onRefresh={handleRefresh}
      ListHeaderComponent={
        <View style={styles.header}>
          <EventHeaderCard event={event} />
          {isOpen && (
            <>
              <ResponsePicker
                options={event.response_options}
                selectedOptionId={myResponse?.response_option}
                eventId={eventId}
              />
              <Pressable
                onPress={handleCloseEvent}
                disabled={isClosing}
                style={({ pressed }) => [
                  styles.closeButton,
                  (pressed || isClosing) && styles.closeButtonPressed,
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={16}
                  color={theme.colors.error}
                />
                <Text variant="labelMedium" style={styles.closeButtonText}>
                  {isClosing ? "Closing…" : "Close event"}
                </Text>
              </Pressable>
            </>
          )}
        </View>
      }
      ListEmptyComponent={EmptyState}
      contentInsetAdjustmentBehavior="automatic"
    />
  );
};

const styles = StyleSheet.create((theme) => ({
  header: {
    gap: 12,
    marginBottom: 12,
  },
  closeButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 10,
    borderRadius: 12,
    borderCurve: "continuous",
    backgroundColor: theme.colors.secondarySystemBackground,
    boxShadow: theme.colors.shadowCard,
  },
  closeButtonPressed: {
    opacity: 0.6,
  },
  closeButtonText: {
    color: theme.colors.error,
  },
}));
