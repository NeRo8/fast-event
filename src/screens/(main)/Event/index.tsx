import { ListRenderItemInfo, View } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import { EmptyList } from "@components/EmptyList";
import { ItemList } from "@components/ItemList";
import { EventResponseItem } from "@components/items/EventResponseItem";

import { EventScreenProps } from "@navigations/types";

import { useEvent } from "@services/api/events/queries";
import type { EventResponseItem as EventResponseItemType } from "@services/api/events/types";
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

const renderItem = ({ item }: ListRenderItemInfo<EventResponseItemType>) => (
  <EventResponseItem {...item} />
);

export const EventScreen = ({ route }: EventScreenProps) => {
  const { eventId } = route.params;
  const { data: event, refetch, isRefetching } = useEvent(eventId);
  const { data: profile } = useProfile();

  const isActive = event?.status === "active";
  const myResponse = event?.responses?.find((r) => r.user.id === profile?.id);

  if (!event) return <EventDetailSkeleton />;

  return (
    <ItemList
      data={event.responses}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderItem}
      refreshing={isRefetching}
      onRefresh={refetch}
      ListHeaderComponent={
        <View style={styles.header}>
          <EventHeaderCard event={event} isActive={isActive} />
          {isActive && (
            <ResponsePicker myResponse={myResponse} eventId={eventId} />
          )}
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
