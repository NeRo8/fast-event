import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  useSelectedGroupIdSelector,
  useSelectedOrganizationIdSelector,
} from "@store/AppStore";

import {
  addGroupMember,
  createEvent,
  createGroup,
  removeGroupMember,
} from "./api";
import { AddGroupMemberBody, CreateEventBody, CreateGroupBody } from "./types";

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
      const resolvedGroupId = overrideGroupId ?? groupId;

      if (!resolvedGroupId) {
        throw new Error("Group ID is required");
      }

      return createEvent(resolvedGroupId, body);
    },
    onSettled: async (_data, _error, variables) => {
      const resolvedGroupId = variables?.groupId ?? groupId;
      if (resolvedGroupId) {
        await queryClient.invalidateQueries({
          queryKey: ["groupEvents", resolvedGroupId],
        });
      }

      if (organizationId) {
        await queryClient.invalidateQueries({
          queryKey: ["events", organizationId],
        });
      }
    },
  });
};

type AddGroupMemberVariables = {
  userId: number;
  body: AddGroupMemberBody;
};

export const useAddGroupMember = () => {
  const queryClient = useQueryClient();
  const groupId = useSelectedGroupIdSelector();

  return useMutation({
    mutationFn: ({ userId, body }: AddGroupMemberVariables) => {
      if (!groupId) {
        throw new Error("Group ID is required");
      }

      return addGroupMember(groupId, userId, body);
    },
    onSettled: async () => {
      if (!groupId) return;
      await queryClient.invalidateQueries({
        queryKey: ["groupMembers", groupId],
      });
    },
  });
};

export const useRemoveGroupMember = () => {
  const queryClient = useQueryClient();
  const groupId = useSelectedGroupIdSelector();

  return useMutation({
    mutationFn: (userId: number) => {
      if (!groupId) {
        throw new Error("Group ID is required");
      }

      return removeGroupMember(groupId, userId);
    },
    onSettled: async () => {
      if (!groupId) return;
      await queryClient.invalidateQueries({
        queryKey: ["groupMembers", groupId],
      });
    },
  });
};
