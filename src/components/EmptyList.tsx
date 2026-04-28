import { colors } from "@/src/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

interface EmptyListProps {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  title: string;
  description: string;
}

export const EmptyList = ({ icon, title, description }: EmptyListProps) => (
  <View style={styles.root}>
    <Ionicons name={icon} size={52} color={colors.tertiaryLabel} />
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.description}>{description}</Text>
  </View>
);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingTop: 80,
    paddingHorizontal: 32,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.secondaryLabel,
  },
  description: {
    fontSize: 15,
    color: colors.tertiaryLabel,
    textAlign: "center",
  },
});
