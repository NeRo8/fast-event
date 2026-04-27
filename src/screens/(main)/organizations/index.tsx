import { useOrganizations } from "@/src/services/api/organizations/queries";
import { Organization } from "@/src/services/api/organizations/types";
import { FlatList, ListRenderItemInfo, Text, View } from "react-native";
import { OrganizationItem } from "./widgets/OrganizationItem";

const keyExtractor = (item: Organization) => item.id.toString();

const renderItem = ({ item }: ListRenderItemInfo<Organization>) => {
  return <OrganizationItem {...item} />;
};

export const ChooseOrganization = () => {
  const { data: organizations } = useOrganizations();

  return (
    <View>
      <Text>Choose Organization</Text>
      <FlatList
        data={organizations}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
      />
    </View>
  );
};
