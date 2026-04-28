import { useMutation } from "@tanstack/react-query";

import { registerDevice, signIn } from "./api";
import { RegisterDeviceBody, SignInParams } from "./types";

export const useSignIn = () =>
  useMutation({
    mutationFn: (params: SignInParams) => signIn(params),
  });

export const useRegisterDevice = () =>
  useMutation({
    mutationFn: (body: RegisterDeviceBody) => registerDevice(body),
  });
