import {
  useSelectedGroupIdSelector,
  useSelectedOrganizationIdSelector,
} from "@/src/store/AppStore";
import { useQuery } from "@tanstack/react-query";
import {
  availableGroupMembers,
  getGroup,
  getGroupEvents,
  getGroupMembers,
  getGroups,
} from "./api";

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

export const useGroup = () => {
  const organizationId = useSelectedOrganizationIdSelector();
  const groupId = useSelectedGroupIdSelector();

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

export const useGroupEvents = () => {
  const organizationId = useSelectedOrganizationIdSelector();
  const groupId = useSelectedGroupIdSelector();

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

export const useGroupMembers = () => {
  const organizationId = useSelectedOrganizationIdSelector();
  const groupId = useSelectedGroupIdSelector();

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

export const useAvailableGroupMembers = () => {
  const organizationId = useSelectedOrganizationIdSelector();
  const groupId = useSelectedGroupIdSelector();

  return useQuery({
    queryKey: ["availableGroupMembers", organizationId, groupId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }

      if (!groupId) {
        throw new Error("Group ID is required");
      }

      return availableGroupMembers(organizationId, groupId);
    },
    enabled: !!organizationId && !!groupId,
  });
};
