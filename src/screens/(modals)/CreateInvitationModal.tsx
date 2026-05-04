import { ScrollView } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import { CreateInvitationForm } from "@components/forms/CreateInvitationForm";

import { CreateInvitationModalScreenProps } from "@navigations/types";

export const CreateInvitationModalScreen = (
  _: CreateInvitationModalScreenProps,
) => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      <CreateInvitationForm />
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
