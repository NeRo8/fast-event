import type { ResponseBody, ResponseItem } from "../types";

export type GroupsListResponse = ResponseBody<"organizations_groups_list">;
export type Group = ResponseItem<"organizations_groups_list">;
