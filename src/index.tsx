import { useEffect } from "react";

import { QueryClientProvider } from "@tanstack/react-query";
import { registerRootComponent } from "expo";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { RootNavigation } from "./navigations";
import { queryClient } from "./services/api/client";
import {
  registerBackgroundHandler,
  setupForegroundHandler,
} from "./services/firebase/messaging";

registerBackgroundHandler();

const App = () => {
  useEffect(() => {
    return setupForegroundHandler();
  }, []);

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <RootNavigation />
      </QueryClientProvider>
    </SafeAreaProvider>
  );
};

registerRootComponent(App);
