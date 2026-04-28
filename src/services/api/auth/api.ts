import api from "../client";
import type { SignInResponse } from "./types";

export const signIn = async (params: {
  username: string;
  password: string;
}): Promise<SignInResponse> => {
  const { data } = await api.post<SignInResponse>("/auth/token/", params);
  return data;
};
