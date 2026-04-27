import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { EventsScreen } from "../screens/(main)/Events";
import { GroupsScreen } from "../screens/(main)/Groups";
import { ProfileScreen } from "../screens/(main)/Profile";
import { MainStackParamList } from "./types";

const MainBottomTabNavigator = createBottomTabNavigator<MainStackParamList>();

export const MainNavigation = () => {
  return (
    <MainBottomTabNavigator.Navigator>
      <MainBottomTabNavigator.Screen name="Events" component={EventsScreen} />
      <MainBottomTabNavigator.Screen name="Groups" component={GroupsScreen} />
      <MainBottomTabNavigator.Screen name="Profile" component={ProfileScreen} />
    </MainBottomTabNavigator.Navigator>
  );
};
