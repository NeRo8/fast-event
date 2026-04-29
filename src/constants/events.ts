import type { Ionicons } from "@expo/vector-icons";

import type { components } from "@services/api/schema.d";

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
    color: "#34C759",
  },
  { value: "onMyWay", label: "On my way", icon: "walk", color: "#007AFF" },
  {
    value: "willArriveInAHour",
    label: "In an hour",
    icon: "time-outline",
    color: "#FF9500",
  },
  {
    value: "willArriveInALongTime",
    label: "Later",
    icon: "hourglass-outline",
    color: "#8E8E93",
  },
  {
    value: "reject",
    label: "Reject",
    icon: "close-circle-outline",
    color: "#FF3B30",
  },
];

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
