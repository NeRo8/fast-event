import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { ChooseOrganizationScreen } from "../screens/(main)/ChooseOrganization";

import {
  useAppStoreHydrated,
  useSelectedOrganizationIdSelector,
} from "../store/AppStore";

import { colors } from "../constants/colors";
import { EventScreen } from "../screens/(main)/Event";
import {
  useGroupPermissions,
  useOrganizationPermissions,
} from "../services/api/permissions/queries";
import { GroupNavigation } from "./GroupNavigation";
import { MainNavigation } from "./MainNavigation";
import { GlobalStackParamList } from "./types";

const GlobalNativeStack = createNativeStackNavigator<GlobalStackParamList>();

export const GlobalNavigation = () => {
  const hydrated = useAppStoreHydrated();
  const selectedOrganizationId = useSelectedOrganizationIdSelector();

  useOrganizationPermissions();
  useGroupPermissions();

  if (!hydrated) return null;

  return (
    <GlobalNativeStack.Navigator
      initialRouteName={selectedOrganizationId ? "Main" : "ChooseOrganization"}
      screenOptions={{
        headerShown: false,
        headerBackButtonDisplayMode: "minimal",
        headerStyle: {
          backgroundColor: colors.tint,
        },
        headerTitleStyle: {
          color: colors.onTint,
        },
        headerTintColor: colors.onTint,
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
        options={{
          headerShown: true,
          headerTitle: "Choose Organization",
        }}
      />
    </GlobalNativeStack.Navigator>
  );
};
