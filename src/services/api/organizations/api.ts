import api from "../client";

import type {
  AddOrgMemberBody,
  AddOrgMemberResponse,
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

export const addOrgMember = async (
  organizationId: number,
  body: AddOrgMemberBody,
) => {
  const { data } = await api.post<AddOrgMemberResponse>(
    `/organizations/${organizationId}/members/`,
    body,
  );
  return data;
};

export const removeOrgMember = async (
  organizationId: number,
  userId: number,
) => {
  await api.delete(`/organizations/${organizationId}/members/${userId}/`);
};
