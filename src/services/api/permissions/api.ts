import api from "../client";

import type {
  GroupPermissionsResponse,
  OrganizationPermissionsResponse,
} from "./types";

export const getOrganizationPermissions = async (organizationId: number) => {
  const { data } = await api.get<OrganizationPermissionsResponse>(
    `/organizations/${organizationId}/permissions/`,
  );
  return data;
};

export const getGroupPermissions = async (
  organizationId: number,
  groupId: number,
) => {
  const { data } = await api.get<GroupPermissionsResponse>(
    `/organizations/${organizationId}/groups/${groupId}/permissions/`,
  );

  return data;
};
