import api from "../client";

import type { ProfileResponse } from "./types";

export const getProfile = async () => {
  const { data } = await api.get<ProfileResponse>("/auth/me/");
  return data;
};
