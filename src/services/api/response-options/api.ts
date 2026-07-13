import api from "../client";

import type {
  CreateResponseOptionBody,
  ResponseOption,
  ResponseOptionsListResponse,
} from "./types";

export const getResponseOptions = async (organizationId: number) => {
  const { data } = await api.get<ResponseOptionsListResponse>(
    `/organizations/${organizationId}/response-options/`,
  );
  return data;
};

export const createResponseOption = async (
  organizationId: number,
  body: CreateResponseOptionBody,
) => {
  const { data } = await api.post<ResponseOption>(
    `/organizations/${organizationId}/response-options/`,
    body,
  );
  return data;
};

export const deleteResponseOption = async (responseOptionId: number) => {
  await api.delete(`/response-options/${responseOptionId}/`);
};
