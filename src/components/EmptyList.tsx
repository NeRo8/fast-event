import { View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

interface EmptyListProps {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  title: string;
  description: string;
}

export const EmptyList = ({ icon, title, description }: EmptyListProps) => {
  const { theme } = useUnistyles();

  return (
    <View style={styles.root}>
      <Ionicons name={icon} size={52} color={theme.colors.tertiaryLabel} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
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
    color: theme.colors.secondaryLabel,
  },
  description: {
    fontSize: 15,
    color: theme.colors.tertiaryLabel,
    textAlign: "center",
  },
}));
