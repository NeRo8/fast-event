import { colors } from "@/src/constants/colors";
import { Organization } from "@/src/services/api/organizations/types";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Pressable, StyleSheet, Text, View } from "react-native";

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
              color={isSelected ? colors.onTint : colors.secondaryLabel}
            />
          </View>

          <View style={styles.textBlock}>
            <Text style={styles.name}>{name}</Text>
            {description ? (
              <Text style={styles.description} numberOfLines={1}>
                {description}
              </Text>
            ) : null}
          </View>

          {isSelected && (
            <Ionicons name="checkmark-circle" size={24} color={colors.tint} />
          )}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 16,
    gap: 12,
    borderWidth: 2,
    boxShadow: colors.shadowCard,
  },
  rowUnselected: {
    borderColor: colors.transparent,
  },
  rowSelected: {
    borderColor: colors.tint,
    boxShadow: colors.shadowOrgSelected,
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
    backgroundColor: colors.tertiarySystemBackground,
  },
  iconWrapSelected: {
    backgroundColor: colors.tint,
  },
  textBlock: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.label,
  },
  description: {
    fontSize: 14,
    color: colors.secondaryLabel,
  },
});
