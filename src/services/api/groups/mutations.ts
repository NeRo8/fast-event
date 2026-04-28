import {
  useSelectedGroupIdSelector,
  useSelectedOrganizationIdSelector,
} from "@/src/store/AppStore";
import { useMutation } from "@tanstack/react-query";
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
  RemoveGroupMemberBody,
} from "./types";

export const useCreateGroup = () => {
  const organizationId = useSelectedOrganizationIdSelector();

  return useMutation({
    mutationFn: (body: CreateGroupBody) => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return createGroup(organizationId, body);
    },
  });
};

export const useCreateEvent = () => {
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
  });
};

export const useInviteGroupMember = () => {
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
  });
};

export const useRemoveGroupMember = () => {
  const organizationId = useSelectedOrganizationIdSelector();
  const groupId = useSelectedGroupIdSelector();

  return useMutation({
    mutationFn: (body: RemoveGroupMemberBody) => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      if (!groupId) {
        throw new Error("Group ID is required");
      }

      return removeGroupMember(organizationId, groupId, body);
    },
  });
};
