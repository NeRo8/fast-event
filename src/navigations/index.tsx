import { NavigationContainer } from "@react-navigation/native";

import { useIsAuthenticatedSelector } from "../store/AuthStore";


import { AuthNavigation } from "./AuthNavigation";
import { GlobalNavigation } from "./GlobalNavigation";

export const RootNavigation = () => {
  const isAuthenticated = useIsAuthenticatedSelector();

  return (
    <NavigationContainer>
      {isAuthenticated ? <GlobalNavigation /> : <AuthNavigation />}
    </NavigationContainer>
  );
};
