import api from "../client";

import type {
  CreateEventTemplateBody,
  EventTemplate,
  EventTemplatesListResponse,
} from "./types";

export const getEventTemplates = async (organizationId: number) => {
  const { data } = await api.get<EventTemplatesListResponse>(
    `/organizations/${organizationId}/event-templates/`,
  );
  return data;
};

export const createEventTemplate = async (
  organizationId: number,
  body: CreateEventTemplateBody,
) => {
  const { data } = await api.post<EventTemplate>(
    `/organizations/${organizationId}/event-templates/`,
    body,
  );
  return data;
};

export const deleteEventTemplate = async (eventTemplateId: number) => {
  await api.delete(`/event-templates/${eventTemplateId}/`);
};
