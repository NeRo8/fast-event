import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useSelectedOrganizationIdSelector } from "@store/AppStore";

import { respondToEvent } from "./api";
import type { RespondToEventInput } from "./types";

export type RespondToEventVariables = {
  eventId: number;
  body: RespondToEventInput;
};

export const useRespondToEvent = () => {
  const queryClient = useQueryClient();
  const organizationId = useSelectedOrganizationIdSelector();

  return useMutation({
    mutationFn: ({ eventId, body }: RespondToEventVariables) => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return respondToEvent(organizationId, eventId, body);
    },
    onSettled: async (_data, _error, variables) => {
      if (!organizationId) return;
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["events", organizationId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["event", organizationId, variables.eventId],
        }),
      ]);
    },
  });
};
