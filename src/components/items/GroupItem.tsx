import { colors } from "@/src/constants/colors";
import { GlobalNativeStackNavigationProp } from "@/src/navigations/types";
import { useSetSelectedGroup } from "@/src/store/AppStore";
import { Group } from "@/src/services/api/groups/types";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export const GroupItem = ({ id, name, description }: Group) => {
  const navigation = useNavigation<GlobalNativeStackNavigationProp<"Group">>();
  const setSelectedGroup = useSetSelectedGroup();

  const handlePress = () => {
    Haptics.selectionAsync();
    setSelectedGroup(id);
    navigation.navigate("Group");
  };
  return (
    <TouchableOpacity onPress={handlePress}>
      <View style={styles.card}>
        <View style={styles.iconWrap}>
          <Ionicons name="people" size={20} color={colors.tint} />
        </View>
        <View style={styles.textBlock}>
          <Text style={styles.name}>{name}</Text>
          {description ? (
            <Text style={styles.description} numberOfLines={2}>
              {description}
            </Text>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.secondarySystemBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 14,
    gap: 12,
    boxShadow: colors.shadowCard,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 11,
    borderCurve: "continuous",
    backgroundColor: "rgba(0, 122, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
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
    lineHeight: 19,
  },
});
