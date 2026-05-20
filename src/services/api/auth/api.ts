import api from "../client";

import type {
  RegisterDeviceBody,
  RegisterDeviceResponse,
  SignInParams,
  SignInResponse,
} from "./types";

export const signIn = async (params: SignInParams) => {
  const { data } = await api.post<SignInResponse>("/auth/token/", params);
  return data;
};

export const registerDevice = async (body: RegisterDeviceBody) => {
  const { data } = await api.post<RegisterDeviceResponse>(
    "/auth/expo-tokens/",
    body,
  );

  return data;
};
