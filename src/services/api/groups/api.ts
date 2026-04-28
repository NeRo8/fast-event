import api from "../client";

import type {
  AvailableGroupMembersListResponse,
  CreateEventBody,
  CreateEventResponse,
  CreateGroupBody,
  GroupEventsListResponse,
  GroupMembersListResponse,
  GroupResponse,
  GroupsListResponse,
  InviteGroupMemberBody,
  RemoveGroupMemberResponse,
} from "./types";

export const getGroups = async (organizationId: number) => {
  const { data } = await api.get<GroupsListResponse>(
    `/organizations/${organizationId}/groups/`,
  );
  return data;
};

export const getGroup = async (organizationId: number, groupId: number) => {
  const { data } = await api.get<GroupResponse>(
    `/organizations/${organizationId}/groups/${groupId}/`,
  );
  return data;
};

export const getGroupEvents = async (
  organizationId: number,
  groupId: number,
) => {
  const { data } = await api.get<GroupEventsListResponse>(
    `/organizations/${organizationId}/groups/${groupId}/events/`,
  );
  return data;
};

export const getGroupMembers = async (
  organizationId: number,
  groupId: number,
) => {
  const { data } = await api.get<GroupMembersListResponse>(
    `/organizations/${organizationId}/groups/${groupId}/members/`,
  );
  return data;
};

export const createGroup = async (
  organizationId: number,
  body: CreateGroupBody,
) => {
  const { data } = await api.post<GroupResponse>(
    `/organizations/${organizationId}/groups/`,
    body,
  );

  return data;
};

export const createEvent = async (
  organizationId: number,
  groupId: number,
  body: CreateEventBody,
) => {
  const { data } = await api.post<CreateEventResponse>(
    `/organizations/${organizationId}/groups/${groupId}/events/`,
    body,
  );

  return data;
};

export const inviteGroupMember = async (
  organizationId: number,
  groupId: number,
  body: InviteGroupMemberBody,
) => {
  const { data } = await api.post<GroupMembersListResponse>(
    `/organizations/${organizationId}/groups/${groupId}/members/`,
    body,
  );
  return data;
};

export const removeGroupMember = async (
  organizationId: number,
  groupId: number,
  userId: number,
) => {
  const { data } = await api.delete<RemoveGroupMemberResponse>(
    `/organizations/${organizationId}/groups/${groupId}/members/${userId}/`,
  );

  return data;
};

export const availableGroupMembers = async (
  organizationId: number,
  groupId: number,
) => {
  const { data } = await api.get<AvailableGroupMembersListResponse>(
    `/organizations/${organizationId}/groups/${groupId}/members/available/`,
  );
  return data;
};
