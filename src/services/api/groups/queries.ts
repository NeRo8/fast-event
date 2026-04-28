import { useSelectedOrganizationIdSelector } from "@/src/store/AppStore";
import { useQuery } from "@tanstack/react-query";
import { getGroup, getGroupEvents, getGroupMembers, getGroups } from "./api";

export const useGroups = () => {
  const organizationId = useSelectedOrganizationIdSelector();

  return useQuery({
    queryKey: ["groups", organizationId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return getGroups(organizationId);
    },
    enabled: !!organizationId,
  });
};

export const useGroup = (groupId: number | null) => {
  const organizationId = useSelectedOrganizationIdSelector();

  return useQuery({
    queryKey: ["group", organizationId, groupId],
    queryFn: () => {
      if (!organizationId || !groupId) {
        throw new Error("Organization ID and group ID are required");
      }
      return getGroup(organizationId, groupId);
    },
    enabled: !!organizationId && !!groupId,
  });
};

export const useGroupEvents = (groupId: number | null) => {
  const organizationId = useSelectedOrganizationIdSelector();

  return useQuery({
    queryKey: ["groupEvents", organizationId, groupId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      if (!groupId) {
        throw new Error("Group ID is required");
      }
      return getGroupEvents(organizationId, groupId);
    },
    enabled: !!organizationId && !!groupId,
  });
};

export const useGroupMembers = (groupId: number | null) => {
  const organizationId = useSelectedOrganizationIdSelector();

  return useQuery({
    queryKey: ["groupMembers", organizationId, groupId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      if (!groupId) {
        throw new Error("Group ID is required");
      }
      return getGroupMembers(organizationId, groupId);
    },
    enabled: !!organizationId && !!groupId,
  });
};
