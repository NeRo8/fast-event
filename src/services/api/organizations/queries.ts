import { useQuery } from "@tanstack/react-query";
import { getOrganizations } from "./api";

export const useOrganizations = () =>
  useQuery({
    queryKey: ["organizations"],
    queryFn: getOrganizations,
  });
