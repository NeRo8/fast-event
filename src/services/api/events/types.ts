import type { ResponseBody, ResponseItem } from "../types";

export type EventsListResponse = ResponseBody<"organizations_events_list">;
export type Event = ResponseItem<"organizations_events_list">;

export type EventResponse = ResponseBody<"organizations_events_retrieve">;
