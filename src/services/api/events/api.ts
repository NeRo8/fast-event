import api from "../api";
import type { EventResponse, EventsListResponse } from "./types";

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
