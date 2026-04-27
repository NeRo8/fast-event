import { Organization } from "@/src/services/api/organizations/types";
import { Text, View } from "react-native";

export const OrganizationItem = ({ name, description }: Organization) => {
  return (
    <View>
      <Text>{name}</Text>
      <Text>{description}</Text>
    </View>
  );
};
