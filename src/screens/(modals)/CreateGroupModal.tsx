import { ScrollView } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import { CreateGroupForm } from "@components/forms/CreateGroupForm";

import { CreateGroupModalScreenProps } from "@navigations/types";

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
  },
  contentContainer: {
    flexGrow: 1,
    padding: 24,
  },
});
