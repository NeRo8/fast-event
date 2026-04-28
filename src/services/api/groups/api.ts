import api from "../client";
import type {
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
