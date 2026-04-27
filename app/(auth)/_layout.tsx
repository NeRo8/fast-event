import { useIsAuthenticatedSelector } from "@/src/store/AuthStore";
import { Redirect, Stack } from "expo-router";

export default function AuthLayout() {
  const isAuthenticated = useIsAuthenticatedSelector();

  if (isAuthenticated) {
    return <Redirect href="/(main)/choose-organization" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "white" },
      }}
    />
  );
}
