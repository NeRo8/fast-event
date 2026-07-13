import type { components } from "../schema.d";
import type { ResponseBody } from "../types";

export type SignInParams = Pick<
  components["schemas"]["TokenObtainPair"],
  "email" | "password"
>;
export type SignInResponse = ResponseBody<"auth_login_create">;

export type RegisterDeviceBody = components["schemas"]["PushToken"];
