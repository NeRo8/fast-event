import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { MaterialTopTabScreenProps } from "@react-navigation/material-top-tabs";
import {
  CompositeScreenProps,
  NavigatorScreenParams,
} from "@react-navigation/native";
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

// ============================== Auth Stack ==============================
export type AuthStackParamList = {
  SignIn: undefined;
};

type AuthNativeStackNavigationScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

export type SignInScreenProps = AuthNativeStackNavigationScreenProps<"SignIn">;

// ============================== Main Stack ==============================

export type MainTabsParamList = {
  Events: undefined;
  Groups: undefined;
  Members: undefined;
  Profile: undefined;
};

type MainBottomTabNavigationScreenProps<T extends keyof MainTabsParamList> =
  BottomTabScreenProps<MainTabsParamList, T>;

export type EventsScreenProps = CompositeScreenProps<
  MainBottomTabNavigationScreenProps<"Events">,
  GlobalNativeStackNavigationScreenProps
>;
export type MembersScreenProps = CompositeScreenProps<
  MainBottomTabNavigationScreenProps<"Members">,
  GlobalNativeStackNavigationScreenProps
>;

export type ProfileCompositeScreenProps = CompositeScreenProps<
  MainBottomTabNavigationScreenProps<"Profile">,
  GlobalNativeStackNavigationScreenProps
>;

export type GroupsCompositeScreenProps = CompositeScreenProps<
  MainBottomTabNavigationScreenProps<"Groups">,
  GlobalNativeStackNavigationScreenProps
>;

// ============================== Group Stack ==============================

export type GroupTabsParamList = {
  GroupEvents: { groupId: number };
  GroupMembers: { groupId: number };
};

type GroupMaterialTopTabNavigationScreenProps<
  T extends keyof GroupTabsParamList,
> = MaterialTopTabScreenProps<GroupTabsParamList, T>;

export type GroupEventsCompositeScreenProps = CompositeScreenProps<
  GroupMaterialTopTabNavigationScreenProps<"GroupEvents">,
  GlobalNativeStackNavigationScreenProps
>;

export type GroupMembersCompositeScreenProps = CompositeScreenProps<
  GroupMaterialTopTabNavigationScreenProps<"GroupMembers">,
  GlobalNativeStackNavigationScreenProps
>;

// ============================== Global Stack ==============================

export type GlobalStackParamList = {
  Main: NavigatorScreenParams<MainTabsParamList> | undefined;
  Group: undefined;
  CreateGroupModal: undefined;
  Event: { eventId: number };
  CreateEventModal:
    | {
        showGroupSelector?: boolean;
      }
    | undefined;
  ChooseOrganization: undefined;
  OrganizationInvitations: undefined;
  AddMemberToGroupModal: undefined;
  CreateInvitationModal: undefined;
};

type GlobalNativeStackNavigationScreenProps<
  T extends keyof GlobalStackParamList = keyof GlobalStackParamList,
> = NativeStackScreenProps<GlobalStackParamList, T>;

export type MainScreenProps = GlobalNativeStackNavigationScreenProps<"Main">;
export type GroupScreenProps = GlobalNativeStackNavigationScreenProps<"Group">;
export type CreateGroupModalScreenProps =
  GlobalNativeStackNavigationScreenProps<"CreateGroupModal">;
export type EventScreenProps = GlobalNativeStackNavigationScreenProps<"Event">;
export type CreateEventModalScreenProps =
  GlobalNativeStackNavigationScreenProps<"CreateEventModal">;
export type ChooseOrganizationScreenProps =
  GlobalNativeStackNavigationScreenProps<"ChooseOrganization">;
export type AddMemberToGroupModalScreenProps =
  GlobalNativeStackNavigationScreenProps<"AddMemberToGroupModal">;
export type CreateInvitationModalScreenProps =
  GlobalNativeStackNavigationScreenProps<"CreateInvitationModal">;
export type GlobalNativeStackNavigationProp<
  T extends keyof GlobalStackParamList = keyof GlobalStackParamList,
> = NativeStackNavigationProp<GlobalStackParamList, T>;

declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends GlobalStackParamList {}
  }
}
