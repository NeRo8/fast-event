import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useSelectedOrganizationIdSelector } from "@store/AppStore";

import { createInvitation } from "./api";
import type { CreateInvitationInput } from "./types";

export const useCreateInvitation = () => {
  const queryClient = useQueryClient();
  const organizationId = useSelectedOrganizationIdSelector();

  return useMutation({
    mutationFn: (body: CreateInvitationInput) => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return createInvitation(organizationId, body);
    },
    onSettled: async () => {
      if (!organizationId) return;
      await queryClient.invalidateQueries({
        queryKey: ["organizationInvitations", organizationId],
      });
    },
  });
};
