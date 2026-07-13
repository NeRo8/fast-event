import type { ResponseBody } from "../types";

export type ProfileResponse = ResponseBody<"auth_me_retrieve">;
export type Profile = ProfileResponse;
