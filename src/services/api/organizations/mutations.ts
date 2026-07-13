import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useSelectedOrganizationIdSelector } from "@store/AppStore";

import { addOrgMember, removeOrgMember } from "./api";
import type { AddOrgMemberBody } from "./types";

export const useAddOrgMember = () => {
  const queryClient = useQueryClient();
  const organizationId = useSelectedOrganizationIdSelector();

  return useMutation({
    mutationFn: (body: AddOrgMemberBody) => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return addOrgMember(organizationId, body);
    },
    onSettled: async () => {
      if (!organizationId) return;
      await queryClient.invalidateQueries({
        queryKey: ["orgMembers", organizationId],
      });
    },
  });
};

export const useRemoveOrgMember = () => {
  const queryClient = useQueryClient();
  const organizationId = useSelectedOrganizationIdSelector();

  return useMutation({
    mutationFn: (userId: number) => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return removeOrgMember(organizationId, userId);
    },
    onSettled: async () => {
      if (!organizationId) return;
      await queryClient.invalidateQueries({
        queryKey: ["orgMembers", organizationId],
      });
    },
  });
};
