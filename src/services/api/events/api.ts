import api from "../client";

import type {
  EventDetail,
  EventResponse,
  EventResponsesListResponse,
  EventsListResponse,
  RespondToEventInput,
} from "./types";

export const getEvents = async (organizationId: number) => {
  const { data } = await api.get<EventsListResponse>(
    `/organizations/${organizationId}/events/`,
  );
  return data;
};

export const getEvent = async (eventId: number) => {
  const { data } = await api.get<EventDetail>(`/events/${eventId}/`);
  return data;
};

export const getEventResponses = async (eventId: number) => {
  const { data } = await api.get<EventResponsesListResponse>(
    `/events/${eventId}/responses/`,
  );
  return data;
};

export const respondToEvent = async (
  eventId: number,
  body: RespondToEventInput,
) => {
  const { data } = await api.post<EventResponse>(
    `/events/${eventId}/response/`,
    body,
  );
  return data;
};

export const closeEvent = async (eventId: number) => {
  const { data } = await api.post<EventDetail>(`/events/${eventId}/close/`);
  return data;
};
