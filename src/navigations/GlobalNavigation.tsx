import { useEffect } from "react";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useUnistyles } from "react-native-unistyles";

import { ChooseOrganizationScreen } from "@screens/(main)/ChooseOrganization";
import { EventScreen } from "@screens/(main)/Event";
import { OrganizationInvitationsScreen } from "@screens/(main)/OrgInvitations";
import { AddMemberToGroupModalScreen } from "@screens/(modals)/AddMemberToGroupModal";
import { CreateEventModalScreen } from "@screens/(modals)/CreateEventModal";
import { CreateGroupModalScreen } from "@screens/(modals)/CreateGroupModal";
import { CreateInvitationModalScreen } from "@screens/(modals)/CreateInvitationModal";

import {
  useGroupPermissions,
  useOrganizationPermissions,
} from "@services/api/permissions/queries";
import { setupForegroundHandler } from "@services/firebase/messaging";

import { useSelectedOrganizationIdSelector } from "@store/AppStore";

import { GroupNavigation } from "./GroupNavigation";
import { useDeviceRegistration } from "./hooks/useDeviceRegistration";
import { MainNavigation } from "./MainNavigation";
import { GlobalStackParamList } from "./types";

const GlobalNativeStack = createNativeStackNavigator<GlobalStackParamList>();

export const GlobalNavigation = () => {
  const hasDefaultOrganization = useSelectedOrganizationIdSelector();
  const { theme } = useUnistyles();

  useOrganizationPermissions();
  useGroupPermissions();
  useDeviceRegistration();

  useEffect(() => {
    return setupForegroundHandler();
  }, []);

  return (
    <GlobalNativeStack.Navigator
      initialRouteName={hasDefaultOrganization ? "Main" : "ChooseOrganization"}
      screenOptions={{
        headerShown: false,
        headerBackButtonDisplayMode: "minimal",
        headerStyle: {
          backgroundColor: theme.colors.tint,
        },
        headerTitleStyle: {
          color: theme.colors.onTint,
        },
        headerTintColor: theme.colors.onTint,
        contentStyle: {
          backgroundColor: theme.colors.tertiarySystemBackground,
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
        name="AddMemberToGroupModal"
        component={AddMemberToGroupModalScreen}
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
      <GlobalNativeStack.Screen
        name="OrganizationInvitations"
        component={OrganizationInvitationsScreen}
        options={{
          headerShown: true,
          headerTitle: "Invitations",
          presentation: "modal",
        }}
      />
      <GlobalNativeStack.Screen
        name="CreateInvitationModal"
        component={CreateInvitationModalScreen}
        options={{
          headerShown: true,
          headerTitle: "Create Invitation",
          presentation: "modal",
        }}
      />
    </GlobalNativeStack.Navigator>
  );
};
