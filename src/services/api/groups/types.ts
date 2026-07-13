import type { ResponseBody, ResponseItem, components } from "../types";

export type RoleEnum = components["schemas"]["RoleEnum"];

export type GroupsListResponse = ResponseBody<"organizations_groups_list">;
export type Group = ResponseItem<"organizations_groups_list">;

export type GroupResponse = ResponseBody<"groups_retrieve">;

export type GroupEventsListResponse = ResponseBody<"groups_events_list">;
export type GroupEvent = ResponseItem<"groups_events_list">;

export type GroupMembersListResponse = ResponseBody<"groups_members_list">;
export type GroupMember = ResponseItem<"groups_members_list">;

export type CreateGroupBody = Pick<
  components["schemas"]["Group"],
  "name" | "description"
>;

export type CreateEventBody = Pick<
  components["schemas"]["Event"],
  "title" | "description" | "response_option_ids" | "expires_at"
>;
export type CreateEventResponse = ResponseBody<"groups_events_create">;

export type AddGroupMemberBody = components["schemas"]["AddGroupMember"];
export type AddGroupMemberResponse = ResponseBody<"groups_members_create">;
