import { QueryClientProvider } from "@tanstack/react-query";
import { RootNavigation } from "./navigations";
import { queryClient } from "./services/api/api";

import { registerRootComponent } from "expo";

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <RootNavigation />
    </QueryClientProvider>
  );
};

registerRootComponent(App);
