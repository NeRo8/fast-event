import { colors } from "@/src/constants/colors";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  StyleSheet,
  Text,
} from "react-native";

interface ButtonProps extends PressableProps {
  isPending?: boolean;
  title: string;
}

export const Button = ({
  onPress,
  disabled,
  title,
  isPending,
}: ButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        disabled && styles.buttonDisabled,
        pressed && styles.buttonPressed,
      ]}
    >
      {isPending ? (
        <ActivityIndicator color={colors.onTint} />
      ) : (
        <Text style={[styles.title, disabled && styles.titleDisabled]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 52,
    backgroundColor: colors.tint,
    borderRadius: 12,
    borderCurve: "continuous",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    boxShadow: colors.shadowPrimaryButton,
    shadowColor: colors.shadowPrimaryButton,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonDisabled: {
    backgroundColor: colors.secondarySystemBackground,
    boxShadow: colors.shadowCard,
    shadowColor: colors.shadowCard,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  title: {
    color: colors.onTint,
    fontSize: 17,
    fontWeight: "600",
  },
  titleDisabled: {
    color: colors.secondaryLabel,
  },
});
