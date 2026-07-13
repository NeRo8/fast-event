import { useMutation, useQueryClient } from "@tanstack/react-query";

import { respondToEvent } from "./api";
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
