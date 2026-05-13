export const colors = {
  // ── Text ──────────────────────────────────────────────────────────────────
  label: "#111827",
  secondaryLabel: "#4B5563",
  tertiaryLabel: "#9CA3AF",
  placeholderText: "#9CA3AF",
  descriptionText: "#9CA3AF",

  // ── Backgrounds ───────────────────────────────────────────────────────────
  systemBackground: "#FFFFFF",
  secondarySystemBackground: "#F9FAFB",
  tertiarySystemBackground: "#F3F4F6",
  cardBackground: "#FFFFFF",

  // ── Fills & separators ────────────────────────────────────────────────────
  separator: "#E5E7EB",
  tertiarySystemFill: "#D1D5DB",

  // ── Brand ─────────────────────────────────────────────────────────────────
  tint: "#007AFF",
  onTint: "#FFFFFF",

  // Tint with alpha — used for icon wrappers, selection highlights, avatars
  tintAlpha04: "rgba(0, 122, 255, 0.04)",
  tintAlpha08: "rgba(0, 122, 255, 0.08)",
  tintAlpha10: "rgba(0, 122, 255, 0.1)",
  tintAlpha12: "rgba(0, 122, 255, 0.12)",

  // White with alpha — used on tint-colored hero/header surfaces
  onTintAlpha20: "rgba(255, 255, 255, 0.2)",
  onTintAlpha25: "rgba(255, 255, 255, 0.25)",
  onTintAlpha40: "rgba(255, 255, 255, 0.4)",
  onTintAlpha60: "rgba(255, 255, 255, 0.6)",
  onTintAlpha70: "rgba(255, 255, 255, 0.7)",
  onTintAlpha75: "rgba(255, 255, 255, 0.75)",

  // ── Semantic states ───────────────────────────────────────────────────────
  success: "#34C759",
  successMutedBg: "rgba(52, 199, 89, 0.12)",
  callButton: "#34C759",
  warning: "#FF9500",
  systemGray: "#8E8E93",
  error: "#FF3B30",

  // ── Overlays & shadows ────────────────────────────────────────────────────
  backdropOverlay: "rgba(17, 24, 39, 0.45)",
  transparent: "transparent",

  shadowLogo: "0 4px 16px rgba(0, 122, 255, 0.35)",
  shadowPrimaryButton: "0 4px 12px rgba(0, 122, 255, 0.3)",
  shadowCard: "0 1px 4px rgba(0, 0, 0, 0.06)",
  shadowOrgSelected: "0 2px 12px rgba(0, 122, 255, 0.15)",
} as const;
