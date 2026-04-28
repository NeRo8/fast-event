import {
  useSelectedGroupIdSelector,
  useSelectedOrganizationIdSelector,
} from "@/src/store/AppStore";
import { useQuery } from "@tanstack/react-query";
import { getGroupPermissions, getOrganizationPermissions } from "./api";

export const useOrganizationPermissions = () => {
  const organizationId = useSelectedOrganizationIdSelector();

  return useQuery({
    queryKey: ["organizationPermissions", organizationId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return getOrganizationPermissions(organizationId);
    },
    enabled: !!organizationId,
  });
};

export const useGroupPermissions = () => {
  const organizationId = useSelectedOrganizationIdSelector();
  const groupId = useSelectedGroupIdSelector();

  return useQuery({
    queryKey: ["groupPermissions", organizationId, groupId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      if (!groupId) {
        throw new Error("Group ID is required");
      }
      return getGroupPermissions(organizationId, groupId);
    },
    enabled: !!organizationId && !!groupId,
  });
};
