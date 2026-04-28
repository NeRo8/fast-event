import { CreateEventForm } from "@/src/components/forms/CreateEventForm";
import { colors } from "@/src/constants/colors";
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
    backgroundColor: colors.systemBackground,
  },
  contentContainer: {
    flexGrow: 1,
    padding: 24,
  },
});
