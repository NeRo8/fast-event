import { colors } from "@/src/constants/colors";
import { ChooseOrganizationScreenProps } from "@/src/navigations/types";
import { useOrganizations } from "@/src/services/api/organizations/queries";
import { Organization } from "@/src/services/api/organizations/types";
import {
  useRememberOrganizationIdSelector,
  useSelectedOrganizationIdSelector,
  useSetRememberOrganizationId,
  useSetSelectedOrganization,
} from "@/src/store/AppStore";
import { Ionicons } from "@expo/vector-icons";
import { Checkbox } from "expo-checkbox";
import * as Haptics from "expo-haptics";
import { useCallback } from "react";
import {
  FlatList,
  ListRenderItemInfo,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { OrganizationItem } from "./widgets/OrganizationItem";

const keyExtractor = (item: Organization) => item.id.toString();

export const ChooseOrganizationScreen = ({
  navigation,
}: ChooseOrganizationScreenProps) => {
  const { data: organizations } = useOrganizations();
  const insets = useSafeAreaInsets();

  const rememberOrganizationId = useRememberOrganizationIdSelector();
  const selectedOrganizationId = useSelectedOrganizationIdSelector();

  const setRememberOrganizationId = useSetRememberOrganizationId();
  const setSelectedOrganization = useSetSelectedOrganization();

  const handlePressOrganization = useCallback(
    (organizationId: number) => setSelectedOrganization(organizationId),
    [setSelectedOrganization],
  );

  const renderItem = ({ item }: ListRenderItemInfo<Organization>) => (
    <OrganizationItem
      {...item}
      isSelected={selectedOrganizationId === item.id}
      onPress={() => handlePressOrganization(item.id)}
    />
  );

  const handlePressContinue = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    navigation.reset({ index: 0, routes: [{ name: "Main" }] });
  }, [navigation]);

  const handlePressRemember = useCallback(() => {
    Haptics.selectionAsync();
    setRememberOrganizationId(!rememberOrganizationId);
  }, [rememberOrganizationId, setRememberOrganizationId]);

  return (
    <View style={styles.screen}>
      <FlatList
        data={organizations}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentInsetAdjustmentBehavior="automatic"
        style={styles.screen}
        contentContainerStyle={styles.listContent}
      />
      <View style={[styles.footer, { paddingBottom: insets.bottom }]}>
        <Pressable onPress={handlePressRemember} style={styles.rememberRow}>
          <Checkbox
            value={rememberOrganizationId}
            onValueChange={handlePressRemember}
            color={rememberOrganizationId ? colors.tint : undefined}
          />
          <Text style={styles.rememberLabel}>
            Remember and skip this step next time
          </Text>
        </Pressable>

        <Pressable
          onPress={handlePressContinue}
          disabled={!selectedOrganizationId}
          style={({ pressed }) => [
            styles.continueButton,
            !selectedOrganizationId && styles.continueButtonDisabled,
            pressed && !!selectedOrganizationId && styles.continueButtonPressed,
          ]}
        >
          <Text
            style={[
              styles.continueText,
              !selectedOrganizationId && styles.continueTextDisabled,
            ]}
          >
            Continue
          </Text>
          {!!selectedOrganizationId && (
            <Ionicons name="arrow-forward" size={18} color={colors.onTint} />
          )}
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.systemBackground,
  },
  listContent: {
    flexGrow: 1,
    padding: 16,
    gap: 10,
  },
  footer: {
    padding: 16,
    gap: 12,
    borderTopWidth: 0.5,
    borderTopColor: colors.separator,
    backgroundColor: colors.systemBackground,
  },
  rememberRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  rememberLabel: {
    fontSize: 15,
    color: colors.secondaryLabel,
    flex: 1,
  },
  continueButton: {
    height: 52,
    backgroundColor: colors.tint,
    borderRadius: 14,
    borderCurve: "continuous",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  continueButtonDisabled: {
    backgroundColor: colors.tertiarySystemFill,
  },
  continueButtonPressed: {
    opacity: 0.75,
  },
  continueText: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.onTint,
  },
  continueTextDisabled: {
    color: colors.tertiaryLabel,
  },
});
