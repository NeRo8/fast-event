import type { RequestBody, ResponseBody, ResponseItem } from "../types";

export type OrganizationsListResponse = ResponseBody<"organizations_list">;
export type Organization = ResponseItem<"organizations_list">;

export type OrganizationResponse = ResponseBody<"organizations_retrieve">;

export type OrgMembersListResponse = ResponseBody<"organizations_members_list">;
export type OrgMember = ResponseItem<"organizations_members_list">;

export type OrganizationInvitationsListResponse =
  ResponseBody<"organizations_invitations_list">;
export type OrganizationInvitation =
  ResponseItem<"organizations_invitations_list">;

export type CreateInvitationInput =
  RequestBody<"organizations_invitations_create">;
