import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useSelectedOrganizationIdSelector } from "@/src/store/AppStore";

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
    onSettled: (_data, _error, variables) => {
      if (!organizationId) return;
      void queryClient.invalidateQueries({
        queryKey: ["events", organizationId],
      });
      void queryClient.invalidateQueries({
        queryKey: ["event", organizationId, variables.eventId],
      });
    },
  });
};
