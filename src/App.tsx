import { useEffect } from "react";

import { QueryClientProvider } from "@tanstack/react-query";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { RootNavigation } from "./navigations";
import { queryClient } from "./services/api/client";
import { setupForegroundHandler } from "./services/firebase/messaging";

export default function App() {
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
}
