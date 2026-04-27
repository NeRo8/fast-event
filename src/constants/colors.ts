import { PlatformColor } from "react-native";

/**
 * Central palette: semantic iOS colors where available, plus fixed brand values.
 */
export const colors = {
  label: PlatformColor("label"),
  secondaryLabel: PlatformColor("secondaryLabel"),
  tertiaryLabel: PlatformColor("tertiaryLabel"),
  placeholderText: PlatformColor("placeholderText"),
  systemBackground: PlatformColor("systemBackground"),
  secondarySystemBackground: PlatformColor("secondarySystemBackground"),
  tertiarySystemBackground: PlatformColor("tertiarySystemBackground"),
  secondarySystemGroupedBackground: PlatformColor("secondarySystemGroupedBackground"),
  separator: PlatformColor("separator"),
  tertiarySystemFill: PlatformColor("tertiarySystemFill"),

  tint: "#007AFF",
  onTint: "#FFFFFF",
  success: "#34C759",
  successMutedBg: "rgba(52, 199, 89, 0.12)",
  transparent: "transparent",

  shadowLogo: "0 4px 16px rgba(0, 122, 255, 0.35)",
  shadowPrimaryButton: "0 4px 12px rgba(0, 122, 255, 0.3)",
  shadowCard: "0 1px 4px rgba(0, 0, 0, 0.06)",
  shadowOrgSelected: "0 2px 12px rgba(0, 122, 255, 0.15)",
};
