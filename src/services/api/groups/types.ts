import type { ResponseBody, ResponseItem } from "../types";

export type GroupsListResponse = ResponseBody<"organizations_groups_list">;
export type Group = ResponseItem<"organizations_groups_list">;

export type GroupResponse = ResponseBody<"organizations_groups_retrieve">;
export type GroupItem = ResponseItem<"organizations_groups_retrieve">;

export type GroupEventsListResponse =
  ResponseBody<"organizations_groups_events_list">;
export type GroupEvent = ResponseItem<"organizations_groups_events_list">;

export type GroupMembersListResponse =
  ResponseBody<"organizations_groups_members_list">;
export type GroupMember = ResponseItem<"organizations_groups_members_list">;
