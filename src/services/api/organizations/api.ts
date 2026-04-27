import api from "../api";
import type { OrganizationsListResponse } from "./types";

export const getOrganizations = async () => {
  const { data } = await api.get<OrganizationsListResponse>("/organizations/");
  return data;
};
