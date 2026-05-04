import React from "react";

import { Text as RNText, type TextProps } from "react-native";

import { StyleSheet, type UnistylesVariants } from "react-native-unistyles";

export type TextVariant = NonNullable<
  UnistylesVariants<typeof stylesheet>["variant"]
>;

export interface CustomTextProps extends TextProps {
  variant?: TextVariant;
}

export const Text = ({ variant = "body", style, ...rest }: CustomTextProps) => {
  stylesheet.useVariants({ variant });

  return <RNText style={[stylesheet.text, style]} {...rest} />;
};

const stylesheet = StyleSheet.create((theme) => ({
  text: {
    variants: {
      variant: {
        headerLarge: {
          fontSize: 36,
          fontWeight: "700",
          color: theme.colors.label,
        },
        headerMedium: {
          fontSize: 24,
          fontWeight: "700",
          color: theme.colors.label,
        },
        headerSmall: {
          fontSize: 18,
          fontWeight: "700",
          color: theme.colors.label,
        },
        body: {
          fontSize: 16,
          fontWeight: "400",
          color: theme.colors.label,
        },
        labelLarge: {
          fontSize: 16,
          fontWeight: "600",
          color: theme.colors.secondaryLabel,
        },
        labelMedium: {
          fontSize: 14,
          fontWeight: "600",
          color: theme.colors.secondaryLabel,
        },
        labelSmall: {
          fontSize: 10,
          fontWeight: "600",
          color: theme.colors.tertiaryLabel,
        },
        subHeaderLarge: {
          fontSize: 22,
          fontWeight: "600",
          color: theme.colors.label,
        },
        subHeaderMedium: {
          fontSize: 18,
          fontWeight: "600",
          color: theme.colors.label,
        },
        subHeaderSmall: {
          fontSize: 16,
          fontWeight: "600",
          color: theme.colors.label,
        },
        error: {
          fontSize: 16,
          fontWeight: "400",
          color: theme.colors.error,
        },
        placeholder: {
          fontSize: 16,
          fontWeight: "400",
          color: theme.colors.placeholderText,
        },
        description: {
          fontSize: 14,
          fontWeight: "400",
          color: theme.colors.descriptionText,
        },
      },
    },
  },
}));
