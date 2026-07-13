import api from "../client";

import type {
  AddGroupMemberBody,
  AddGroupMemberResponse,
  CreateEventBody,
  CreateEventResponse,
  CreateGroupBody,
  GroupEventsListResponse,
  GroupMembersListResponse,
  GroupResponse,
  GroupsListResponse,
} from "./types";

export const getGroups = async (organizationId: number) => {
  const { data } = await api.get<GroupsListResponse>(
    `/organizations/${organizationId}/groups/`,
  );
  return data;
};

export const getGroup = async (groupId: number) => {
  const { data } = await api.get<GroupResponse>(`/groups/${groupId}/`);
  return data;
};

export const getGroupEvents = async (groupId: number) => {
  const { data } = await api.get<GroupEventsListResponse>(
    `/groups/${groupId}/events/`,
  );
  return data;
};

export const getGroupMembers = async (groupId: number) => {
  const { data } = await api.get<GroupMembersListResponse>(
    `/groups/${groupId}/members/`,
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

export const createEvent = async (groupId: number, body: CreateEventBody) => {
  const { data } = await api.post<CreateEventResponse>(
    `/groups/${groupId}/events/`,
    body,
  );

  return data;
};

export const addGroupMember = async (
  groupId: number,
  userId: number,
  body: AddGroupMemberBody,
) => {
  const { data } = await api.post<AddGroupMemberResponse>(
    `/groups/${groupId}/members/${userId}/`,
    body,
  );
  return data;
};

export const removeGroupMember = async (groupId: number, userId: number) => {
  await api.delete(`/groups/${groupId}/members/${userId}/`);
};
