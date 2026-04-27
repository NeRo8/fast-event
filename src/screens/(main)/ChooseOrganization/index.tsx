import { useOrganizations } from "@/src/services/api/organizations/queries";
import { Organization } from "@/src/services/api/organizations/types";
import {
  useSelectedOrganizationIdSelector,
  useSetSelectedOrganization,
} from "@/src/store/AppStore";
import { Ionicons } from "@expo/vector-icons";
import { Checkbox } from "expo-checkbox";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  ListRenderItemInfo,
  PlatformColor,
  Pressable,
  Text,
  View,
} from "react-native";
import { OrganizationItem } from "./widgets/OrganizationItem";

const keyExtractor = (item: Organization) => item.id.toString();

export const ChooseOrganizationScreen = () => {
  const router = useRouter();
  const { data: organizations } = useOrganizations();

  const [rememberOrganization, setRememberOrganization] = useState(false);
  const selectedOrganizationId = useSelectedOrganizationIdSelector();
  const setSelectedOrganization = useSetSelectedOrganization();

  const handlePressOrganization = useCallback(
    (organizationId: number) => setSelectedOrganization(organizationId),
    [],
  );

  const renderItem = ({ item }: ListRenderItemInfo<Organization>) => (
    <OrganizationItem
      {...item}
      isSelected={selectedOrganizationId === item.id}
      onPress={() => handlePressOrganization(item.id)}
    />
  );

  const handlePressContinue = useCallback(() => {
    if (rememberOrganization) {
      setSelectedOrganization(selectedOrganizationId);
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.replace("/(main)/events");
  }, [rememberOrganization, selectedOrganizationId]);

  return (
    <View
      style={{ flex: 1, backgroundColor: PlatformColor("systemBackground") }}
    >
      <FlatList
        data={organizations}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ padding: 16, gap: 10 }}
      />

      <View
        style={{
          padding: 16,
          gap: 12,
          borderTopWidth: 0.5,
          borderTopColor: PlatformColor("separator"),
          backgroundColor: PlatformColor("systemBackground"),
        }}
      >
        <Pressable
          onPress={() => {
            Haptics.selectionAsync();
            setRememberOrganization((v) => !v);
          }}
          style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
        >
          <Checkbox
            value={rememberOrganization}
            onValueChange={setRememberOrganization}
            color={rememberOrganization ? "#007AFF" : undefined}
          />
          <Text
            style={{
              fontSize: 15,
              color: PlatformColor("secondaryLabel"),
              flex: 1,
            }}
          >
            Remember and skip this step next time
          </Text>
        </Pressable>

        <Pressable
          onPress={handlePressContinue}
          disabled={!selectedOrganizationId}
          style={({ pressed }) => ({
            height: 52,
            backgroundColor: selectedOrganizationId
              ? "#007AFF"
              : PlatformColor("tertiarySystemFill"),
            borderRadius: 14,
            borderCurve: "continuous",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            opacity: pressed ? 0.75 : 1,
          })}
        >
          <Text
            style={{
              fontSize: 17,
              fontWeight: "600",
              color: selectedOrganizationId
                ? "white"
                : PlatformColor("tertiaryLabel"),
            }}
          >
            Continue
          </Text>
          {!!selectedOrganizationId && (
            <Ionicons name="arrow-forward" size={18} color="white" />
          )}
        </Pressable>
      </View>
    </View>
  );
};
