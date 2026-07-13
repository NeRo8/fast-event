import { useQuery } from "@tanstack/react-query";

import {
  useSelectedGroupIdSelector,
  useSelectedOrganizationIdSelector,
} from "@store/AppStore";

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

export const useGroup = () => {
  const groupId = useSelectedGroupIdSelector();

  return useQuery({
    queryKey: ["group", groupId],
    queryFn: () => {
      if (!groupId) {
        throw new Error("Group ID is required");
      }
      return getGroup(groupId);
    },
    enabled: !!groupId,
  });
};

export const useGroupEvents = () => {
  const groupId = useSelectedGroupIdSelector();

  return useQuery({
    queryKey: ["groupEvents", groupId],
    queryFn: () => {
      if (!groupId) {
        throw new Error("Group ID is required");
      }
      return getGroupEvents(groupId);
    },
    enabled: !!groupId,
  });
};

export const useGroupMembers = () => {
  const groupId = useSelectedGroupIdSelector();

  return useQuery({
    queryKey: ["groupMembers", groupId],
    queryFn: () => {
      if (!groupId) {
        throw new Error("Group ID is required");
      }
      return getGroupMembers(groupId);
    },
    enabled: !!groupId,
  });
};
