import { Pressable, View } from "react-native";


import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

import { Organization } from "@services/api/organizations/types";

type OrganizationItemProps = Organization & {
  onPress: () => void;
  isSelected: boolean;
};

export const OrganizationItem = ({
  name,
  description,
  onPress,
  isSelected,
}: OrganizationItemProps) => {
  const { theme } = useUnistyles();

  const handlePress = () => {
    Haptics.selectionAsync();
    onPress();
  };

  return (
    <Pressable onPress={handlePress}>
      {({ pressed }) => (
        <View
          style={[
            styles.row,
            isSelected ? styles.rowSelected : styles.rowUnselected,
            pressed && styles.rowPressed,
          ]}
        >
          <View
            style={[
              styles.iconWrap,
              isSelected ? styles.iconWrapSelected : styles.iconWrapDefault,
            ]}
          >
            <Ionicons
              name="business-outline"
              size={22}
              color={
                isSelected ? theme.colors.onTint : theme.colors.secondaryLabel
              }
            />
          </View>

          <View style={styles.textBlock}>
            <Text style={styles.name}>{name}</Text>
            {!!description && (
              <Text style={styles.description} numberOfLines={1}>
                {description}
              </Text>
            )}
          </View>

          {isSelected && (
            <Ionicons
              name="checkmark-circle"
              size={24}
              color={theme.colors.tint}
            />
          )}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 16,
    gap: 12,
    borderWidth: 2,
    boxShadow: theme.colors.shadowCard,
  },
  rowUnselected: {
    borderColor: theme.colors.transparent,
  },
  rowSelected: {
    borderColor: theme.colors.tint,
    boxShadow: theme.colors.shadowOrgSelected,
  },
  rowPressed: {
    opacity: 0.75,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 11,
    borderCurve: "continuous",
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapDefault: {
    backgroundColor: theme.colors.tertiarySystemBackground,
  },
  iconWrapSelected: {
    backgroundColor: theme.colors.tint,
  },
  textBlock: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.label,
  },
  description: {
    fontSize: 14,
    color: theme.colors.secondaryLabel,
  },
}));
