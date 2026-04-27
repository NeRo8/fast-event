import type { ResponseBody, ResponseItem } from "../types";

export type EventsListResponse = ResponseBody<"events_list">;
export type Event = ResponseItem<"events_list">;
