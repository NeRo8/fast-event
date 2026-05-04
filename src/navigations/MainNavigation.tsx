import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useUnistyles } from "react-native-unistyles";

import { EventsScreen } from "@screens/(main)/Events";
import { GroupsScreen } from "@screens/(main)/Groups";
import { MembersScreen } from "@screens/(main)/Members";
import { ProfileScreen } from "@screens/(main)/Profile";

import { MainTabsParamList } from "./types";

const MainBottomTabNavigator = createBottomTabNavigator<MainTabsParamList>();

export const MainNavigation = () => {
  const { theme } = useUnistyles();

  return (
    <MainBottomTabNavigator.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.tint,
        },
        headerTitleStyle: {
          color: theme.colors.onTint,
        },
        headerTintColor: theme.colors.onTint,
      }}
    >
      <MainBottomTabNavigator.Screen
        name="Events"
        component={EventsScreen}
        options={{
          headerTitle: "Events",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar" color={color} size={size} />
          ),
        }}
      />
      <MainBottomTabNavigator.Screen
        name="Groups"
        component={GroupsScreen}
        options={{
          headerTitle: "Groups",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people-circle" color={color} size={size} />
          ),
        }}
      />
      <MainBottomTabNavigator.Screen
        name="Members"
        component={MembersScreen}
        options={{
          headerTitle: "Organization members",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" color={color} size={size} />
          ),
        }}
      />
      <MainBottomTabNavigator.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          headerShadowVisible: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" color={color} size={size} />
          ),
        }}
      />
    </MainBottomTabNavigator.Navigator>
  );
};
