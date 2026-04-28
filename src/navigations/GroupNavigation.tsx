import {
  createMaterialTopTabNavigator,
  MaterialTopTabBarProps,
} from "@react-navigation/material-top-tabs";
import { useCallback } from "react";
import { GroupEventsScreen } from "../screens/(main)/GroupEvents";
import { GroupMembersScreen } from "../screens/(main)/GroupMembers";
import { GroupScreenProps, GroupTabsParamList } from "./types";
import { GroupTabBar } from "./widgets/GroupTabBar";

const GroupTopTabNavigator =
  createMaterialTopTabNavigator<GroupTabsParamList>();

export const GroupNavigation = ({ route }: GroupScreenProps) => {
  const { groupId } = route.params;

  const renderTabBar = useCallback(
    (props: MaterialTopTabBarProps) => (
      <GroupTabBar {...props} groupId={groupId} />
    ),
    [groupId],
  );

  return (
    <GroupTopTabNavigator.Navigator tabBar={renderTabBar}>
      <GroupTopTabNavigator.Screen
        name="GroupEvents"
        component={GroupEventsScreen}
        options={{
          tabBarLabel: "Events",
        }}
        initialParams={{ groupId }}
      />
      <GroupTopTabNavigator.Screen
        name="GroupMembers"
        component={GroupMembersScreen}
        options={{
          tabBarLabel: "Members",
        }}
        initialParams={{ groupId }}
      />
    </GroupTopTabNavigator.Navigator>
  );
};
