import type { ResponseBody } from "../types";

export type OrganizationPermissionsResponse =
  ResponseBody<"organizations_permissions_retrieve">;
export type OrganizationPermissions =
  OrganizationPermissionsResponse["permissions"];

export type GroupPermissionsResponse =
  ResponseBody<"organizations_groups_permissions_retrieve">;
export type GroupPermissions = GroupPermissionsResponse["permissions"];
