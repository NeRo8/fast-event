import { ScrollView } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import { AddOrgMemberForm } from "@components/forms/AddOrgMemberForm";

import { AddOrgMemberModalScreenProps } from "@navigations/types";

export const AddOrgMemberModalScreen = (_: AddOrgMemberModalScreenProps) => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      <AddOrgMemberForm />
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
