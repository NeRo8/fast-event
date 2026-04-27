import type { ResponseBody, ResponseItem } from "../types";

export type OrganizationsListResponse = ResponseBody<"organizations_list">;
export type Organization = ResponseItem<"organizations_list">;
