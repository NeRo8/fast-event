import {
  ActivityIndicator,
  Pressable,
  PressableProps,
} from "react-native";

import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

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
  const titleStyle = disabled ? styles.titleDisabled : styles.title;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        disabled && !isPending && styles.buttonDisabled,
        pressed && styles.buttonPressed,
      ]}
    >
      {isPending ? (
        <ActivityIndicator color={theme.colors.onTint} />
      ) : (
        <Text variant="subHeaderSmall" style={titleStyle}>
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
  },
  titleDisabled: {
    color: theme.colors.secondaryLabel,
  },
}));
