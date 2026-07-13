import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useSelectedOrganizationIdSelector } from "@store/AppStore";

import { createResponseOption, deleteResponseOption } from "./api";
import type { CreateResponseOptionBody } from "./types";

export const useCreateResponseOption = () => {
  const queryClient = useQueryClient();
  const organizationId = useSelectedOrganizationIdSelector();

  return useMutation({
    mutationFn: (body: CreateResponseOptionBody) => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return createResponseOption(organizationId, body);
    },
    onSettled: async () => {
      if (!organizationId) return;
      await queryClient.invalidateQueries({
        queryKey: ["responseOptions", organizationId],
      });
    },
  });
};

export const useDeleteResponseOption = () => {
  const queryClient = useQueryClient();
  const organizationId = useSelectedOrganizationIdSelector();

  return useMutation({
    mutationFn: (responseOptionId: number) =>
      deleteResponseOption(responseOptionId),
    onSettled: async () => {
      if (!organizationId) return;
      await queryClient.invalidateQueries({
        queryKey: ["responseOptions", organizationId],
      });
    },
  });
};
