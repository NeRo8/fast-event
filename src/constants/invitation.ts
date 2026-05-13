import type { Ionicons } from "@expo/vector-icons";

import type { components } from "@services/api/schema.d";

import { colors } from "./colors";

type InvitationStatus = components["schemas"]["InvitationStatusEnum"];

export type StatusConfig = {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  bg: string;
};

export const STATUS_CONFIG: Record<InvitationStatus, StatusConfig> = {
  pending: {
    label: "Pending",
    icon: "time-outline",
    color: colors.warning,
    bg: "rgba(255, 149, 0, 0.12)",
  },
  accepted: {
    label: "Accepted",
    icon: "checkmark-circle-outline",
    color: colors.success,
    bg: colors.successMutedBg,
  },
  declined: {
    label: "Declined",
    icon: "close-circle-outline",
    color: colors.error,
    bg: "rgba(255, 59, 48, 0.12)",
  },
} as const;
