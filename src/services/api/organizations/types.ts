import type { ResponseBody, ResponseItem, components } from "../types";

export type OrganizationsListResponse = ResponseBody<"organizations_list">;
export type Organization = ResponseItem<"organizations_list">;

export type OrganizationResponse = ResponseBody<"organizations_retrieve">;

export type OrgMembersListResponse = ResponseBody<"organizations_members_list">;
export type OrgMember = ResponseItem<"organizations_members_list">;

export type AddOrgMemberBody = components["schemas"]["AddOrganizationMember"];
export type AddOrgMemberResponse =
  ResponseBody<"organizations_members_create">;
