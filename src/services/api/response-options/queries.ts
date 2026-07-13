import { useQuery } from "@tanstack/react-query";

import { useSelectedOrganizationIdSelector } from "@store/AppStore";

import { getResponseOptions } from "./api";

export const useResponseOptions = () => {
  const organizationId = useSelectedOrganizationIdSelector();

  return useQuery({
    queryKey: ["responseOptions", organizationId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return getResponseOptions(organizationId);
    },
    enabled: !!organizationId,
  });
};
