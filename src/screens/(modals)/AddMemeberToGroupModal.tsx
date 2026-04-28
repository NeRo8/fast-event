import { AddMemberToGroupForm } from "@/src/components/forms/AddMemberToGroupForm";
import { colors } from "@/src/constants/colors";

import { StyleSheet, View } from "react-native";

export const AddMemeberToGroupModalScreen = () => {
  return (
    <View style={styles.container}>
      <AddMemberToGroupForm />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.systemBackground,
    padding: 24,
  },
});
