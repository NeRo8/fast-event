import { useMutation } from "@tanstack/react-query";

import { signIn } from "./api";
import { SignInParams } from "./types";

export const useSignIn = () =>
  useMutation({
    mutationFn: (params: SignInParams) => signIn(params),
  });
