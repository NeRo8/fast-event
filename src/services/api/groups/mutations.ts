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
    onSettled: async () => {
      if (!organizationId) return;
      await queryClient.invalidateQueries({
        queryKey: ["groups", organizationId],
      });
    },
  });
};

type CreateEventVariables = {
  body: CreateEventBody;
  groupId?: number;
};

export const useCreateEvent = () => {
  const queryClient = useQueryClient();
  const organizationId = useSelectedOrganizationIdSelector();
  const groupId = useSelectedGroupIdSelector();

  return useMutation({
    mutationFn: ({ body, groupId: overrideGroupId }: CreateEventVariables) => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      const resolvedGroupId = overrideGroupId ?? groupId;

      if (!resolvedGroupId) {
        throw new Error("Group ID is required");
      }

      return createEvent(organizationId, resolvedGroupId, body);
    },
    onSettled: async (_data, _error, variables) => {
      if (!organizationId) return;
      const resolvedGroupId = variables?.groupId ?? groupId;
      if (resolvedGroupId) {
        await queryClient.invalidateQueries({
          queryKey: ["groupEvents", organizationId, resolvedGroupId],
        });
      }

      await queryClient.invalidateQueries({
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
    onSettled: async () => {
      if (!organizationId || !groupId) return;
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["groupMembers", organizationId, groupId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["availableGroupMembers", organizationId, groupId],
        }),
      ]);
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
    onSettled: async () => {
      if (!organizationId || !groupId) return;
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["groupMembers", organizationId, groupId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["availableGroupMembers", organizationId, groupId],
        }),
      ]);
    },
  });
};
