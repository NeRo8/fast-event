import { Linking, Pressable } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

interface CallButtonProps {
  phoneNumber: string;
}

export const CallButton = ({ phoneNumber }: CallButtonProps) => {
  const { theme } = useUnistyles();

  const handlePress = async () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      Linking.openURL(`tel:${phoneNumber}`);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => {
        styles.useVariants({ pressed });
        return styles.callButton;
      }}
      accessibilityRole="button"
      accessibilityLabel={`Call ${phoneNumber}`}
    >
      <Ionicons name="call" size={16} color={theme.colors.onTint} />
    </Pressable>
  );
};

const styles = StyleSheet.create((theme) => ({
  callButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: theme.colors.callButton,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    boxShadow: theme.colors.callButton,
    shadowColor: theme.colors.callButton,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    variants: {
      pressed: {
        true: {
          opacity: 0.7,
        },
      },
    },
  },
}));
