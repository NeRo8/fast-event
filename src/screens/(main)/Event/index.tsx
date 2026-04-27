import { colors } from "@/src/constants/colors";
import { useEvent } from "@/src/services/api/events/queries";

import { StyleSheet, Text, View } from "react-native";

export const EventScreen = ({ route }) => {
  const { eventId } = route.params;

  const { data: event } = useEvent(eventId);

  return (
    <View style={styles.screen}>
      <Text>Event</Text>

      <Text>{event?.title}</Text>
      <Text>{event?.description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.systemBackground,
  },
});
