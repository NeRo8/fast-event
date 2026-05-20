import type { RequestBody, ResponseBody } from "../types";

export type SignInParams = RequestBody<"auth_token_create">;
export type SignInResponse = ResponseBody<"auth_token_create">;

export type RegisterDeviceBody = RequestBody<"auth_expo_tokens_create">;
export type RegisterDeviceResponse = ResponseBody<"auth_expo_tokens_create">;
