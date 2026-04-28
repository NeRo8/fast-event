import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { ChooseOrganizationScreen } from "../screens/(main)/ChooseOrganization";

import { useSelectedOrganizationIdSelector } from "../store/AppStore";

import { EventScreen } from "../screens/(main)/Event";
import { GroupNavigation } from "./GroupNavigation";
import { MainNavigation } from "./MainNavigation";
import { GlobalStackParamList } from "./types";

const GlobalNativeStack = createNativeStackNavigator<GlobalStackParamList>();

export const GlobalNavigation = () => {
  const selectedOrganizationId = useSelectedOrganizationIdSelector();

  return (
    <GlobalNativeStack.Navigator
      initialRouteName={selectedOrganizationId ? "Main" : "ChooseOrganization"}
      screenOptions={{
        headerShown: false,
        headerBackButtonDisplayMode: "minimal",
      }}
    >
      <GlobalNativeStack.Screen name="Main" component={MainNavigation} />
      <GlobalNativeStack.Screen
        name="Event"
        component={EventScreen}
        options={{
          headerShown: true,
          headerTitle: "Event",
        }}
      />
      <GlobalNativeStack.Screen
        name="Group"
        component={GroupNavigation}
        options={{
          headerShown: true,
          headerTitle: "Group",
          headerShadowVisible: false,
        }}
      />
      <GlobalNativeStack.Screen
        name="ChooseOrganization"
        component={ChooseOrganizationScreen}
      />
    </GlobalNativeStack.Navigator>
  );
};
