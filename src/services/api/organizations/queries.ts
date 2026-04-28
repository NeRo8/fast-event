import { useSelectedOrganizationIdSelector } from "@/src/store/AppStore";
import { useQuery } from "@tanstack/react-query";
import { getOrgMembers, getOrganization, getOrganizations } from "./api";

export const useOrganizations = () =>
  useQuery({
    queryKey: ["organizations"],
    queryFn: getOrganizations,
  });

export const useOrganization = (organizationId: number | null) =>
  useQuery({
    queryKey: ["organization", organizationId],
    queryFn: () => {
      if (!organizationId) return;

      return getOrganization(organizationId);
    },
    enabled: !!organizationId,
  });

export const useOrgMembers = () => {
  const organizationId = useSelectedOrganizationIdSelector();

  return useQuery({
    queryKey: ["orgMembers", organizationId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return getOrgMembers(organizationId);
    },
    enabled: !!organizationId,
  });
};
