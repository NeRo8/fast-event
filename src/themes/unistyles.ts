import { StyleSheet } from "react-native-unistyles";

import { colors } from "@constants/colors";

const defaultTheme = { colors };

StyleSheet.configure({
  themes: {
    default: defaultTheme,
  },
  settings: {
    initialTheme: "default",
  },
});

declare module "react-native-unistyles" {
  export interface UnistylesThemes {
    default: typeof defaultTheme;
  }
}
