import { Pressable } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

import { logout } from "@utils/logout";

export const SignOutButton = () => {
  const { theme } = useUnistyles();

  const handleSignOut = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    logout();
  };

  return (
    <Pressable
      onPress={handleSignOut}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Ionicons name="log-out-outline" size={18} color={theme.colors.error} />
      <Text variant="subHeaderSmall" style={styles.text}>
        Sign Out
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create((theme) => ({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 50,
    backgroundColor: theme.colors.systemBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    boxShadow: theme.colors.shadowCard,
    marginTop: 4,
  },
  text: {
    color: theme.colors.error,
  },
  pressed: {
    opacity: 0.6,
  },
}));
