import { colors } from "./colors";

export const ROLE_CONFIG = {
  manager: {
    label: "Manager",
    bg: "rgba(0, 122, 255, 0.1)",
    color: colors.tint,
  },
  worker: {
    label: "Worker",
    bg: colors.tertiarySystemBackground,
    color: colors.secondaryLabel,
  },
  org_admin: {
    label: "Admin",
    bg: "rgba(0, 122, 255, 0.1)",
    color: colors.tint,
  },
} as const;
