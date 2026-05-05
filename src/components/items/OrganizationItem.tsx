import { Pressable, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { SkeletonPulse } from "@components/SkeletonPulse";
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
            <Text variant="subHeaderSmall">{name}</Text>
            {!!description && (
              <Text
                variant="description"
                style={styles.description}
                numberOfLines={1}
              >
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

export const OrganizationItemSkeleton = ({
  delayMs = 0,
}: {
  delayMs?: number;
}) => (
  <SkeletonPulse delayMs={delayMs}>
    <View style={skeletonStyles.row}>
      <View style={skeletonStyles.iconWrap} />
      <View style={skeletonStyles.textBlock}>
        <View style={[skeletonStyles.line, { width: "50%" }]} />
        <View style={[skeletonStyles.line, { width: "30%", marginTop: 2 }]} />
      </View>
    </View>
  </SkeletonPulse>
);

const skeletonStyles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 16,
    gap: 12,
    borderWidth: 2,
    borderColor: theme.colors.transparent,
    boxShadow: theme.colors.shadowCard,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 11,
    backgroundColor: theme.colors.separator,
  },
  textBlock: {
    flex: 1,
    gap: 3,
  },
  line: {
    height: 14,
    borderRadius: 4,
    backgroundColor: theme.colors.separator,
  },
}));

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
  description: {
    color: theme.colors.secondaryLabel,
  },
}));
