import { useSelectedOrganizationIdSelector } from "@/src/store/AppStore";
import { useQuery } from "@tanstack/react-query";
import { getGroups } from "./api";

export const useGroups = () => {
  const organizationId = useSelectedOrganizationIdSelector();

  return useQuery({
    queryKey: ["groups", organizationId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return getGroups(organizationId);
    },
    enabled: !!organizationId,
  });
};
