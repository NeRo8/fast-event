import api from "../api";
import type { EventsListResponse } from "./types";

export const getEvents = async () => {
  const { data } = await api.get<EventsListResponse>("/events/");
  return data;
};
