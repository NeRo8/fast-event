import { ScrollView } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import { CreateEventForm } from "@components/forms/CreateEventForm";

import { CreateEventModalScreenProps } from "@navigations/types";

export const CreateEventModalScreen = ({
  route,
}: CreateEventModalScreenProps) => {
  const { showGroupSelector = false } = route.params ?? {};

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <CreateEventForm showGroupSelector={showGroupSelector} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    padding: 24,
  },
});
