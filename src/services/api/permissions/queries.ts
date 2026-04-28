import {
  useSelectedGroupIdSelector,
  useSelectedOrganizationIdSelector,
  useSetGroupPermissions,
  useSetOrganizationPermissions,
} from "@/src/store/AppStore";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { getGroupPermissions, getOrganizationPermissions } from "./api";

export const useOrganizationPermissions = () => {
  const organizationId = useSelectedOrganizationIdSelector();
  const setOrganizationPermissions = useSetOrganizationPermissions();

  const query = useQuery({
    queryKey: ["organizationPermissions", organizationId],
    queryFn: () => {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }
      return getOrganizationPermissions(organizationId);
    },
    enabled: !!organizationId,
  });

  useEffect(() => {
    if (!query.data) return;

    setOrganizationPermissions(query.data.permissions);
  }, [query.data]);

  return query;
};

export const useGroupPermissions = () => {
  const organizationId = useSelectedOrganizationIdSelector();
  const groupId = useSelectedGroupIdSelector();
  const setGroupPermissions = useSetGroupPermissions();

  const query = useQuery({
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

  useEffect(() => {
    if (!query.data) return;

    setGroupPermissions(query.data.permissions);
  }, [query.data]);

  return query;
};
