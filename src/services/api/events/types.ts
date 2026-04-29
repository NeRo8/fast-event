import type { components } from "../schema.d";
import type { ResponseBody, ResponseItem } from "../types";

export type EventsListResponse = ResponseBody<"organizations_events_list">;
export type Event = ResponseItem<"organizations_events_list">;

export type EventResponse = ResponseBody<"organizations_events_retrieve">;

export type RespondToEventInput = {
  response: components["schemas"]["ResponseEnum"];
};

export type EventResponseItem = EventResponse["responses"][number];
