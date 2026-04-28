import api from "../client";
import type { GroupsListResponse } from "./types";

export const getGroups = async (organizationId: number) => {
  const { data } = await api.get<GroupsListResponse>(
    `/organizations/${organizationId}/groups/`,
  );
  return data;
};
