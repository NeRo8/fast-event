import { colors } from "./colors";

export const ROLE_CONFIG = {
  admin: {
    label: "Admin",
    bg: colors.tintAlpha10,
    color: colors.tint,
  },
  member: {
    label: "Member",
    bg: colors.tertiarySystemBackground,
    color: colors.secondaryLabel,
  },
} as const;
