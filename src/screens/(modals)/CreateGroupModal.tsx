import { CreateGroupForm } from "@/src/components/forms/CreateGroupForm";
import { colors } from "@/src/constants/colors";
import { CreateGroupModalScreenProps } from "@/src/navigations/types";
import { ScrollView, StyleSheet } from "react-native";

export const CreateGroupModalScreen = (_: CreateGroupModalScreenProps) => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <CreateGroupForm />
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
