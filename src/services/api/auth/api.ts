import api from "../client";

import type {
  RegisterDeviceBody,
  SignInParams,
  SignInResponse,
} from "./types";

export const signIn = async (params: SignInParams) => {
  const { data } = await api.post<SignInResponse>("/auth/login/", params);
  return data;
};

export const registerDevice = async (body: RegisterDeviceBody) => {
  await api.post("/auth/push-token/", body);
};
