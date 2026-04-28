import { CreateEventForm } from "@/src/components/forms/CreateEventForm";
import { CreateEventModalScreenProps } from "@/src/navigations/types";
import { ScrollView, StyleSheet } from "react-native";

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
