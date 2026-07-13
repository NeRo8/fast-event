import type { ResponseBody, ResponseItem, components } from "../types";

export type ResponseOptionsListResponse =
  ResponseBody<"organizations_response_options_list">;
export type ResponseOption =
  ResponseItem<"organizations_response_options_list">;

export type CreateResponseOptionBody = Pick<
  components["schemas"]["ResponseOption"],
  "label" | "color"
>;
