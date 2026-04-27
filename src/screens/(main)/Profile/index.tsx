import { colors } from "@/src/constants/colors";
import { useProfile } from "@/src/services/api/profile/queries";
import { StyleSheet, Text, View } from "react-native";

export const ProfileScreen = () => {
  const { data: profile } = useProfile();

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>
        Profile settings and account details will be available here.
      </Text>
      <Text style={styles.subtitle}>{profile?.username}</Text>
      <Text style={styles.subtitle}>{profile?.email}</Text>
      <Text style={styles.subtitle}>{profile?.first_name}</Text>
      <Text style={styles.subtitle}>{profile?.last_name}</Text>
      <Text style={styles.subtitle}>{profile?.phone_number}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.systemBackground,
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.label,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 15,
    textAlign: "center",
    color: colors.secondaryLabel,
  },
});
