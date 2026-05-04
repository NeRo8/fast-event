import { useQuery } from "@tanstack/react-query";

import { useSelectedOrganizationIdSelector } from "@store/AppStore";

import {
  getOrgMembers,
  getOrganization,
  getOrganizationInvitations,
  getOrganizations,
} from "./api";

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

export const useOrganizationInvitations = () => {
  const organizationId = useSelectedOrganizationIdSelector();

  return useQuery({
    queryKey: ["organizationInvitations", organizationId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return getOrganizationInvitations(organizationId);
    },
  });
};
