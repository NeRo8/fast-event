import { QueryClientProvider } from "@tanstack/react-query";
import { RootNavigation } from "./navigations";
import { queryClient } from "./services/api/client";

import { SafeAreaProvider } from "react-native-safe-area-context";

import { registerRootComponent } from "expo";

const App = () => {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <RootNavigation />
      </QueryClientProvider>
    </SafeAreaProvider>
  );
};

registerRootComponent(App);
