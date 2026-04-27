import type { ResponseBody, ResponseItem } from "../types";

export type ProfileResponse = ResponseBody<"auth_me_retrieve">;
export type Profile = ResponseItem<"auth_me_retrieve">;
