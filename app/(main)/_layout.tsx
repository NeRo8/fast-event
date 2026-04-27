import { useIsAuthenticatedSelector } from "@/src/store/AuthStore";
import { Redirect, Stack } from "expo-router";

export default function MainLayout() {
  const isAuthenticated = useIsAuthenticatedSelector();

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/sign-in" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "white" },
      }}
    >
      <Stack.Screen
        name="choose-organization"
        options={{ title: "Choose Organization" }}
      />
      <Stack.Screen name="events" options={{ title: "Events" }} />
    </Stack>
  );
}
