import {
  BottomTabNavigationProp,
  BottomTabScreenProps,
} from "@react-navigation/bottom-tabs";
import { MaterialTopTabScreenProps } from "@react-navigation/material-top-tabs";
import {
  CompositeScreenProps,
  NavigatorScreenParams,
} from "@react-navigation/native";
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

export type AuthStackParamList = {
  SignIn: undefined;
};

type AuthNativeStackNavigationScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

export type SignInScreenProps = AuthNativeStackNavigationScreenProps<"SignIn">;

export type MainTabsParamList = {
  Events: undefined;
  Groups: undefined;
  Members: undefined;
  Profile: undefined;
};

type MainBottomTabNavigationScreenProps<T extends keyof MainTabsParamList> =
  BottomTabScreenProps<MainTabsParamList, T>;

export type EventsScreenProps = MainBottomTabNavigationScreenProps<"Events">;
export type ProfileScreenProps = MainBottomTabNavigationScreenProps<"Profile">;
export type GroupsScreenProps = MainBottomTabNavigationScreenProps<"Groups">;
export type MembersScreenProps = MainBottomTabNavigationScreenProps<"Members">;

export type GroupTabsParamList = {
  GroupEvents: { groupId: number };
  GroupMembers: { groupId: number };
};

type GroupMaterialTopTabNavigationScreenProps<
  T extends keyof GroupTabsParamList,
> = MaterialTopTabScreenProps<GroupTabsParamList, T>;

export type GroupEventsScreenProps =
  GroupMaterialTopTabNavigationScreenProps<"GroupEvents">;
export type GroupMembersScreenProps =
  GroupMaterialTopTabNavigationScreenProps<"GroupMembers">;

export type GlobalStackParamList = {
  Main: NavigatorScreenParams<MainTabsParamList> | undefined;
  Group: undefined;
  Event: { eventId: number };
  ChooseOrganization: undefined;
};

type GlobalNativeStackNavigationScreenProps<
  T extends keyof GlobalStackParamList = keyof GlobalStackParamList,
> = NativeStackScreenProps<GlobalStackParamList, T>;

export type GlobalNativeStackNavigationProp<
  T extends keyof GlobalStackParamList = keyof GlobalStackParamList,
> = NativeStackNavigationProp<GlobalStackParamList, T>;
export type MainBottomTabNavigationProp<
  T extends keyof MainTabsParamList = keyof MainTabsParamList,
> = BottomTabNavigationProp<MainTabsParamList, T>;
export type ProfileCompositeScreenProps = CompositeScreenProps<
  MainBottomTabNavigationScreenProps<"Profile">,
  GlobalNativeStackNavigationScreenProps
>;

export type MainScreenProps = GlobalNativeStackNavigationScreenProps<"Main">;
export type GroupScreenProps = GlobalNativeStackNavigationScreenProps<"Group">;
export type EventScreenProps = GlobalNativeStackNavigationScreenProps<"Event">;
export type ChooseOrganizationScreenProps =
  GlobalNativeStackNavigationScreenProps<"ChooseOrganization">;

declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends GlobalStackParamList {}
  }
}
