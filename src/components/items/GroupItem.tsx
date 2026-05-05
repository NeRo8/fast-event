import { TouchableOpacity, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { SkeletonPulse } from "@components/SkeletonPulse";
import { Text } from "@components/Text";

import { GlobalNativeStackNavigationProp } from "@navigations/types";

import { Group } from "@services/api/groups/types";

import { useSetSelectedGroup } from "@store/AppStore";

export const GroupItem = ({ id, name, description }: Group) => {
  const navigation = useNavigation<GlobalNativeStackNavigationProp<"Group">>();
  const setSelectedGroup = useSetSelectedGroup();
  const { theme } = useUnistyles();

  const handlePress = () => {
    Haptics.selectionAsync();
    setSelectedGroup(id);
    navigation.navigate("Group");
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <View style={styles.card}>
        <View style={styles.iconWrap}>
          <Ionicons name="people" size={20} color={theme.colors.tint} />
        </View>
        <View style={styles.textBlock}>
          <Text variant="subHeaderSmall">{name}</Text>
          {!!description && (
            <Text
              variant="description"
              style={styles.description}
              numberOfLines={2}
            >
              {description}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export const GroupItemSkeleton = ({ delayMs = 0 }: { delayMs?: number }) => (
  <SkeletonPulse delayMs={delayMs}>
    <View style={skeletonStyles.card}>
      <View style={skeletonStyles.iconWrap} />
      <View style={skeletonStyles.textBlock}>
        <View style={[skeletonStyles.line, { width: "55%" }]} />
        <View style={[skeletonStyles.line, { width: "35%", marginTop: 2 }]} />
      </View>
    </View>
  </SkeletonPulse>
);

const skeletonStyles = StyleSheet.create((theme) => ({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 14,
    gap: 12,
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
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 14,
    gap: 12,
    boxShadow: theme.colors.shadowCard,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 11,
    borderCurve: "continuous",
    backgroundColor: theme.colors.tintAlpha10,
    alignItems: "center",
    justifyContent: "center",
  },
  textBlock: {
    flex: 1,
    gap: 3,
  },
  description: {
    color: theme.colors.secondaryLabel,
    lineHeight: 19,
  },
}));
