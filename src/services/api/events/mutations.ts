import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useSelectedOrganizationIdSelector } from "@store/AppStore";

import { closeEvent, respondToEvent } from "./api";
import type { RespondToEventInput } from "./types";

export type RespondToEventVariables = {
  eventId: number;
  body: RespondToEventInput;
};

export const useRespondToEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ eventId, body }: RespondToEventVariables) =>
      respondToEvent(eventId, body),
    onSettled: async (_data, _error, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["event", variables.eventId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["eventResponses", variables.eventId],
        }),
      ]);
    },
  });
};

export const useCloseEvent = () => {
  const queryClient = useQueryClient();
  const organizationId = useSelectedOrganizationIdSelector();

  return useMutation({
    mutationFn: (eventId: number) => closeEvent(eventId),
    onSettled: async (data, _error, eventId) => {
      const invalidations = [
        queryClient.invalidateQueries({ queryKey: ["event", eventId] }),
      ];

      if (organizationId) {
        invalidations.push(
          queryClient.invalidateQueries({
            queryKey: ["events", organizationId],
          }),
        );
      }

      if (data) {
        invalidations.push(
          queryClient.invalidateQueries({
            queryKey: ["groupEvents", data.group],
          }),
        );
      }

      await Promise.all(invalidations);
    },
  });
};
