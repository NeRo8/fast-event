import type { Ionicons } from "@expo/vector-icons";

import type { components } from "@services/api/schema.d";

import { colors } from "./colors";

type ResponseEnum = components["schemas"]["ResponseEnum"];

export type ResponseOption = {
  value: ResponseEnum;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
};

export const RESPONSE_OPTIONS: ResponseOption[] = [
  {
    value: "arrivingNow",
    label: "Arriving now",
    icon: "flash",
    color: colors.success,
  },
  {
    value: "onMyWay",
    label: "On my way",
    icon: "walk",
    color: colors.tint,
  },
  {
    value: "willArriveInAHour",
    label: "In an hour",
    icon: "time-outline",
    color: colors.warning,
  },
  {
    value: "willArriveInALongTime",
    label: "Later",
    icon: "hourglass-outline",
    color: colors.systemGray,
  },
  {
    value: "reject",
    label: "Reject",
    icon: "close-circle-outline",
    color: colors.error,
  },
] as const;
