import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

import { GroupEventsScreen } from "../screens/(main)/GroupEvents";
import { GroupMembersScreen } from "../screens/(main)/GroupMembers";

import { GroupTabsParamList } from "./types";
import { GroupTabBar } from "./widgets/GroupTabBar";

const GroupTopTabNavigator =
  createMaterialTopTabNavigator<GroupTabsParamList>();

export const GroupNavigation = () => {
  return (
    <GroupTopTabNavigator.Navigator tabBar={GroupTabBar}>
      <GroupTopTabNavigator.Screen
        name="GroupEvents"
        component={GroupEventsScreen}
        options={{
          tabBarLabel: "Events",
        }}
      />
      <GroupTopTabNavigator.Screen
        name="GroupMembers"
        component={GroupMembersScreen}
        options={{
          tabBarLabel: "Members",
        }}
      />
    </GroupTopTabNavigator.Navigator>
  );
};
