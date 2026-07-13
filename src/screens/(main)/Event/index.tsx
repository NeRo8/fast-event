import { ListRenderItemInfo, View } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import { EmptyList } from "@components/EmptyList";
import { ItemList } from "@components/ItemList";
import { EventResponseItem } from "@components/items/EventResponseItem";

import { EventScreenProps } from "@navigations/types";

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
  const { data: event, refetch, isRefetching } = useEvent(eventId);
  const {
    data: responses,
    refetch: refetchResponses,
    isRefetching: isRefetchingResponses,
  } = useEventResponses(eventId);
  const { data: profile } = useProfile();

  const myResponse = responses?.find((r) => r.user.id === profile?.id);

  if (!event) return <EventDetailSkeleton />;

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
          <ResponsePicker
            options={event.response_options}
            selectedOptionId={myResponse?.response_option}
            eventId={eventId}
          />
        </View>
      }
      ListEmptyComponent={EmptyState}
      contentInsetAdjustmentBehavior="automatic"
    />
  );
};

const styles = StyleSheet.create({
  header: {
    gap: 12,
    marginBottom: 12,
  },
});
