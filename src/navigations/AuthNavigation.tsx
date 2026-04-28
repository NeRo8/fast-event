import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { SignInScreen } from "../screens/(auth)/SignIn";

import { AuthStackParamList } from "./types";

const AuthNativeStack = createNativeStackNavigator<AuthStackParamList>();

export const AuthNavigation = () => {
  return (
    <AuthNativeStack.Navigator
      screenOptions={{
        headerShown: false,
        headerBackButtonDisplayMode: "minimal",
      }}
    >
      <AuthNativeStack.Screen name="SignIn" component={SignInScreen} />
    </AuthNativeStack.Navigator>
  );
};
