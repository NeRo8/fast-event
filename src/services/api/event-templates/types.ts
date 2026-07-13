import type { ResponseBody, ResponseItem, components } from "../types";

export type EventTemplatesListResponse =
  ResponseBody<"organizations_event_templates_list">;
export type EventTemplate =
  ResponseItem<"organizations_event_templates_list">;

export type CreateEventTemplateBody = Pick<
  components["schemas"]["EventTemplate"],
  "title" | "description" | "response_option_ids"
>;
