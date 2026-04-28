import api from "../client";

import type {
  OrgMembersListResponse,
  OrganizationResponse,
  OrganizationsListResponse,
} from "./types";

export const getOrganizations = async () => {
  const { data } = await api.get<OrganizationsListResponse>("/organizations/");
  return data;
};

export const getOrganization = async (organizationId: number) => {
  const { data } = await api.get<OrganizationResponse>(
    `/organizations/${organizationId}/`,
  );
  return data;
};

export const getOrgMembers = async (organizationId: number) => {
  const { data } = await api.get<OrgMembersListResponse>(
    `/organizations/${organizationId}/members/`,
  );
  return data;
};
