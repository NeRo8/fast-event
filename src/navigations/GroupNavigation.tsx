import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { GroupEventsScreen } from "../screens/(main)/GroupEvents";
import { GroupMembersScreen } from "../screens/(main)/GroupMembers";
import { GroupScreenProps, GroupTabsParamList } from "./types";
import { GroupTabBar } from "./widgets/GroupTabBar";

const GroupTopTabNavigator =
  createMaterialTopTabNavigator<GroupTabsParamList>();

export const GroupNavigation = ({ route }: GroupScreenProps) => {
  const { groupId } = route.params;

  return (
    <GroupTopTabNavigator.Navigator tabBar={GroupTabBar}>
      <GroupTopTabNavigator.Screen
        name="GroupEvents"
        component={GroupEventsScreen}
        initialParams={{ groupId }}
      />
      <GroupTopTabNavigator.Screen
        name="GroupMembers"
        component={GroupMembersScreen}
        initialParams={{ groupId }}
      />
    </GroupTopTabNavigator.Navigator>
  );
};
