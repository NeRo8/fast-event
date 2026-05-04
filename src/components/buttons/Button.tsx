import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  Text,
} from "react-native";

import { StyleSheet, useUnistyles } from "react-native-unistyles";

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
  const { theme } = useUnistyles();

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
        <ActivityIndicator color={theme.colors.onTint} />
      ) : (
        <Text style={[styles.title, disabled && styles.titleDisabled]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create((theme) => ({
  button: {
    height: 52,
    backgroundColor: theme.colors.tint,
    borderRadius: 12,
    borderCurve: "continuous",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    boxShadow: theme.colors.shadowPrimaryButton,
    shadowColor: theme.colors.shadowPrimaryButton,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonDisabled: {
    backgroundColor: theme.colors.secondarySystemBackground,
    boxShadow: theme.colors.shadowCard,
    shadowColor: theme.colors.shadowCard,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  title: {
    color: theme.colors.onTint,
    fontSize: 17,
    fontWeight: "600",
  },
  titleDisabled: {
    color: theme.colors.secondaryLabel,
  },
}));
