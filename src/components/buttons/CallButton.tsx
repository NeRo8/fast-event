import { Linking, Pressable, StyleSheet } from "react-native";

import { colors } from "@/src/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

interface CallButtonProps {
  phoneNumber: string;
}

export const CallButton = ({ phoneNumber }: CallButtonProps) => {
  const handlePress = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      Linking.openURL(`tel:${phoneNumber}`);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.callButton,
        pressed && styles.callButtonPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Call ${phoneNumber}`}
    >
      <Ionicons name="call" size={16} color={colors.onTint} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  callButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.callButton,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    boxShadow: colors.callButton,
    shadowColor: colors.callButton,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  callButtonPressed: {
    opacity: 0.7,
  },
});
