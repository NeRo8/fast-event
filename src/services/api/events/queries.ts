import { useSelectedOrganizationIdSelector } from "@/src/store/AppStore";
import { useQuery } from "@tanstack/react-query";
import { getEvent, getEvents } from "./api";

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

export const useEvent = (eventId: number) => {
  const organizationId = useSelectedOrganizationIdSelector();

  return useQuery({
    queryKey: ["event", organizationId, eventId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return getEvent(organizationId, eventId);
    },
  });
};
