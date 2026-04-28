import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  useSelectedGroupIdSelector,
  useSelectedOrganizationIdSelector,
} from "@store/AppStore";

import {
  createEvent,
  createGroup,
  inviteGroupMember,
  removeGroupMember,
} from "./api";
import {
  CreateEventBody,
  CreateGroupBody,
  InviteGroupMemberBody,
} from "./types";

export const useCreateGroup = () => {
  const queryClient = useQueryClient();
  const organizationId = useSelectedOrganizationIdSelector();

  return useMutation({
    mutationFn: (body: CreateGroupBody) => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return createGroup(organizationId, body);
    },
    onSettled: () => {
      if (!organizationId) return;
      void queryClient.invalidateQueries({
        queryKey: ["groups", organizationId],
      });
    },
  });
};

export const useCreateEvent = () => {
  const queryClient = useQueryClient();
  const organizationId = useSelectedOrganizationIdSelector();
  const groupId = useSelectedGroupIdSelector();

  return useMutation({
    mutationFn: (body: CreateEventBody) => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      if (!groupId) {
        throw new Error("Group ID is required");
      }

      return createEvent(organizationId, groupId, body);
    },
    onSettled: () => {
      if (!organizationId || !groupId) return;
      void queryClient.invalidateQueries({
        queryKey: ["groupEvents", organizationId, groupId],
      });

      void queryClient.invalidateQueries({
        queryKey: ["events", organizationId],
      });
    },
  });
};

export const useInviteGroupMember = () => {
  const queryClient = useQueryClient();
  const organizationId = useSelectedOrganizationIdSelector();
  const groupId = useSelectedGroupIdSelector();

  return useMutation({
    mutationFn: (body: InviteGroupMemberBody) => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      if (!groupId) {
        throw new Error("Group ID is required");
      }

      return inviteGroupMember(organizationId, groupId, body);
    },
    onSettled: () => {
      if (!organizationId || !groupId) return;
      void queryClient.invalidateQueries({
        queryKey: ["groupMembers", organizationId, groupId],
      });
      void queryClient.invalidateQueries({
        queryKey: ["availableGroupMembers", organizationId, groupId],
      });
    },
  });
};

export const useRemoveGroupMember = () => {
  const queryClient = useQueryClient();
  const organizationId = useSelectedOrganizationIdSelector();
  const groupId = useSelectedGroupIdSelector();

  return useMutation({
    mutationFn: (userId: number) => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      if (!groupId) {
        throw new Error("Group ID is required");
      }

      return removeGroupMember(organizationId, groupId, userId);
    },
    onSettled: () => {
      if (!organizationId || !groupId) return;
      void queryClient.invalidateQueries({
        queryKey: ["groupMembers", organizationId, groupId],
      });
      void queryClient.invalidateQueries({
        queryKey: ["availableGroupMembers", organizationId, groupId],
      });
    },
  });
};
