import { useQuery } from "@tanstack/react-query";

import { useSelectedOrganizationIdSelector } from "@store/AppStore";

import { getEvent, getEventResponses, getEvents } from "./api";

export const useEvents = () => {
  const organizationId = useSelectedOrganizationIdSelector();

  return useQuery({
    queryKey: ["events", organizationId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }

      return getEvents(organizationId);
    },
    enabled: !!organizationId,
  });
};

export const useEvent = (eventId: number) =>
  useQuery({
    queryKey: ["event", eventId],
    queryFn: () => getEvent(eventId),
  });

export const useEventResponses = (eventId: number) =>
  useQuery({
    queryKey: ["eventResponses", eventId],
    queryFn: () => getEventResponses(eventId),
  });
