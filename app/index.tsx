import { useSelectedOrganizationIdSelector } from "@/src/store/AppStore";
import { useIsAuthenticatedSelector } from "@/src/store/AuthStore";
import { Redirect } from "expo-router";

export default function Index() {
  const isAuthenticated = useIsAuthenticatedSelector();
  const selectedOrganizationId = useSelectedOrganizationIdSelector();

  if (!isAuthenticated) return <Redirect href="/(auth)/sign-in" />;
  if (selectedOrganizationId) return <Redirect href="/(main)/events" />;
  return <Redirect href="/(main)/choose-organization" />;
}
