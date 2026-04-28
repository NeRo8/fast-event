import type {
  RequestBody,
  ResponseBody,
  ResponseItem,
  components,
} from "../types";

export type GroupMembershipRoleEnum =
  components["schemas"]["GroupMembershipRoleEnum"];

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

export type CreateGroupBody = RequestBody<"organizations_groups_create">;
export type CreateGroupResponse = ResponseBody<"organizations_groups_create">;

export type CreateEventBody = RequestBody<"organizations_groups_events_create">;
export type CreateEventResponse =
  ResponseBody<"organizations_groups_events_create">;

export type InviteGroupMemberBody =
  RequestBody<"organizations_groups_members_create">;

export type InviteGroupMemberResponse =
  ResponseBody<"organizations_groups_members_create">;

export type RemoveGroupMemberBody =
  RequestBody<"organizations_groups_members_destroy">;
export type RemoveGroupMemberResponse =
  ResponseBody<"organizations_groups_members_destroy">;

export type AvailableGroupMembersListResponse =
  ResponseBody<"organizations_groups_members_available_list">;
export type AvailableGroupMember =
  ResponseItem<"organizations_groups_members_available_list">;
