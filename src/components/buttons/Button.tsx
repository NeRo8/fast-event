import { ActivityIndicator, Pressable, PressableProps } from "react-native";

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
  const isDisabled = Boolean(disabled && !isPending);

  styles.useVariants({
    disabled: isDisabled,
    pressed: false,
  });

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => {
        styles.useVariants({
          disabled: isDisabled,
          pressed,
        });
        return styles.button;
      }}
    >
      {isPending ? (
        <ActivityIndicator color={theme.colors.onTint} />
      ) : (
        <Text variant="subHeaderSmall" style={styles.title}>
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
    variants: {
      disabled: {
        true: {
          backgroundColor: theme.colors.secondarySystemBackground,
          boxShadow: theme.colors.shadowCard,
          shadowColor: theme.colors.shadowCard,
        },
      },
      pressed: {
        true: {
          opacity: 0.75,
        },
      },
    },
  },
  title: {
    color: theme.colors.onTint,
    variants: {
      disabled: {
        true: {
          color: theme.colors.secondaryLabel,
        },
      },
    },
  },
}));
