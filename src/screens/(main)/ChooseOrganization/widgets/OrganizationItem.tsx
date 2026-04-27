import { Organization } from "@/src/services/api/organizations/types";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { PlatformColor, Pressable, Text, View } from "react-native";

type OrganizationItemProps = Organization & {
  onPress: () => void;
  isSelected: boolean;
};

export const OrganizationItem = ({ name, description, onPress, isSelected }: OrganizationItemProps) => {
  const handlePress = () => {
    Haptics.selectionAsync();
    onPress();
  };

  return (
    <Pressable onPress={handlePress}>
      {({ pressed }) => (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: PlatformColor("secondarySystemBackground"),
            borderRadius: 14,
            borderCurve: "continuous",
            padding: 16,
            gap: 12,
            opacity: pressed ? 0.75 : 1,
            borderWidth: 2,
            borderColor: isSelected ? "#007AFF" : "transparent",
            boxShadow: isSelected
              ? "0 2px 12px rgba(0, 122, 255, 0.15)"
              : "0 1px 4px rgba(0, 0, 0, 0.06)",
          }}
        >
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 11,
              borderCurve: "continuous",
              backgroundColor: isSelected ? "#007AFF" : PlatformColor("tertiarySystemBackground"),
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons
              name="business-outline"
              size={22}
              color={isSelected ? "white" : (PlatformColor("secondaryLabel") as any)}
            />
          </View>

          <View style={{ flex: 1, gap: 3 }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: PlatformColor("label"),
              }}
            >
              {name}
            </Text>
            {description ? (
              <Text
                style={{
                  fontSize: 14,
                  color: PlatformColor("secondaryLabel"),
                }}
                numberOfLines={1}
              >
                {description}
              </Text>
            ) : null}
          </View>

          {isSelected && (
            <Ionicons name="checkmark-circle" size={24} color="#007AFF" />
          )}
        </View>
      )}
    </Pressable>
  );
};
