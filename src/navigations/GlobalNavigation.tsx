import { useEffect } from "react";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { ChooseOrganizationScreen } from "@screens/(main)/ChooseOrganization";
import { EventScreen } from "@screens/(main)/Event";
import { AddMemeberToGroupModalScreen } from "@screens/(modals)/AddMemeberToGroupModal";
import { CreateEventModalScreen } from "@screens/(modals)/CreateEventModal";
import { CreateGroupModalScreen } from "@screens/(modals)/CreateGroupModal";

import { useRegisterDevice } from "@services/api/auth/mutations";
import {
  useGroupPermissions,
  useOrganizationPermissions,
} from "@services/api/permissions/queries";
import {
  getFCMToken,
  requestUserPermission,
} from "@services/firebase/messaging";

import { useSelectedOrganizationIdSelector } from "@store/AppStore";

import { colors } from "@constants/colors";

import { GroupNavigation } from "./GroupNavigation";
import { MainNavigation } from "./MainNavigation";
import { GlobalStackParamList } from "./types";

const GlobalNativeStack = createNativeStackNavigator<GlobalStackParamList>();

export const GlobalNavigation = () => {
  const selectedOrganizationId = useSelectedOrganizationIdSelector();

  const { mutateAsync: registerDevice } = useRegisterDevice();

  useOrganizationPermissions();
  useGroupPermissions();

  useEffect(() => {
    async function prepare() {
      const granted = await requestUserPermission();

      if (!granted) return;

      const token = await getFCMToken();

      if (!token) return;

      await registerDevice({ token });
    }
    prepare();
  }, []);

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
        contentStyle: {
          backgroundColor: colors.tertiarySystemBackground,
        },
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
        name="AddMemeberToGroupModal"
        component={AddMemeberToGroupModalScreen}
        options={{
          headerShown: true,
          headerTitle: "Add Member to Group",
          presentation: "modal",
        }}
      />
      <GlobalNativeStack.Screen
        name="CreateGroupModal"
        component={CreateGroupModalScreen}
        options={{
          headerShown: true,
          headerTitle: "Create Group",
          presentation: "modal",
        }}
      />
      <GlobalNativeStack.Screen
        name="CreateEventModal"
        component={CreateEventModalScreen}
        options={{
          headerShown: true,
          headerTitle: "Create Event",
          presentation: "modal",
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
