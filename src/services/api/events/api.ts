import api from "../client";

import type {
  EventResponse,
  EventsListResponse,
  RespondToEventInput,
} from "./types";

export const getEvents = async (organizationId: number) => {
  const { data } = await api.get<EventsListResponse>(
    `/organizations/${organizationId}/events/`,
  );
  return data;
};

export const getEvent = async (organizationId: number, eventId: number) => {
  const { data } = await api.get<EventResponse>(
    `/organizations/${organizationId}/events/${eventId}/`,
  );
  return data;
};

export const respondToEvent = async (
  organizationId: number,
  eventId: number,
  body: RespondToEventInput,
) => {
  const { data } = await api.post<EventResponse>(
    `/organizations/${organizationId}/events/${eventId}/respond/`,
    body,
  );
  return data;
};
