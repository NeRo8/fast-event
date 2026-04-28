import api from "../client";
import type { SignInParams, SignInResponse } from "./types";

export const signIn = async (params: SignInParams): Promise<SignInResponse> => {
  const { data } = await api.post<SignInResponse>("/auth/token/", params);
  return data;
};
