import { Event } from "@/src/services/api/events/types";
import * as Haptics from "expo-haptics";
import { PlatformColor, Pressable, Text, View } from "react-native";

type EventItemProps = Event & {
  onPress: () => void;
};

const STATUS_CONFIG = {
  active: { label: "Active", color: "#34C759", bg: "rgba(52, 199, 89, 0.12)" },
  closed: { label: "Closed", color: PlatformColor("secondaryLabel"), bg: PlatformColor("tertiarySystemFill") },
};

export const EventItem = ({ title, description, status, onPress }: EventItemProps) => {
  const statusConfig = STATUS_CONFIG[status];

  const handlePress = () => {
    Haptics.selectionAsync();
    onPress();
  };

  return (
    <Pressable onPress={handlePress}>
      {({ pressed }) => (
        <View
          style={{
            backgroundColor: PlatformColor("secondarySystemBackground"),
            borderRadius: 14,
            borderCurve: "continuous",
            padding: 16,
            gap: 8,
            opacity: pressed ? 0.75 : 1,
            boxShadow: "0 1px 4px rgba(0, 0, 0, 0.06)",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: PlatformColor("label"),
                flex: 1,
              }}
              numberOfLines={1}
            >
              {title}
            </Text>
            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 20,
                backgroundColor: statusConfig.bg as any,
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: statusConfig.color as any,
                }}
              >
                {statusConfig.label}
              </Text>
            </View>
          </View>

          {description ? (
            <Text
              style={{ fontSize: 14, color: PlatformColor("secondaryLabel"), lineHeight: 20 }}
              numberOfLines={2}
            >
              {description}
            </Text>
          ) : null}
        </View>
      )}
    </Pressable>
  );
};
