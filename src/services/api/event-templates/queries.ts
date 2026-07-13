import { useQuery } from "@tanstack/react-query";

import { useSelectedOrganizationIdSelector } from "@store/AppStore";

import { getEventTemplates } from "./api";

export const useEventTemplates = () => {
  const organizationId = useSelectedOrganizationIdSelector();

  return useQuery({
    queryKey: ["eventTemplates", organizationId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return getEventTemplates(organizationId);
    },
    enabled: !!organizationId,
  });
};
