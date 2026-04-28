import { useMutation } from "@tanstack/react-query";
import { signIn } from "./api";

export const useSignIn = () =>
  useMutation({
    mutationFn: signIn,
  });
