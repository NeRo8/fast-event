import { ScrollView, StyleSheet } from "react-native";

import { CreateEventForm } from "@components/forms/CreateEventForm";

import { CreateEventModalScreenProps } from "@navigations/types";

export const CreateEventModalScreen = (_: CreateEventModalScreenProps) => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <CreateEventForm />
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
