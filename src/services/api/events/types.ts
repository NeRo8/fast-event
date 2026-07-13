import type { components } from "../schema.d";
import type { ResponseBody, ResponseItem } from "../types";

export type EventsListResponse = ResponseBody<"organizations_events_list">;
export type Event = ResponseItem<"organizations_events_list">;

export type EventDetail = ResponseBody<"events_retrieve">;

export type EventStatus = components["schemas"]["StatusEnum"];

export type ResponseOption = components["schemas"]["ResponseOption"];

export type EventResponsesListResponse = ResponseBody<"events_responses_list">;
export type EventResponse = ResponseItem<"events_responses_list">;

export type RespondToEventInput = Pick<
  components["schemas"]["EventResponse"],
  "response_option" | "comment"
>;
