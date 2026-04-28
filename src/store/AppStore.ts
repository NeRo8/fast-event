import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  GroupPermissions,
  OrganizationPermissions,
} from "../services/api/permissions/types";

type State = {
  rememberOrganizationId: boolean;
  selectedOrganizationId: number | null;
  selectedGroupId: number | null;
  organizationPermissions: OrganizationPermissions;
  groupPermissions: GroupPermissions;
};

type Actions = {
  setRememberOrganizationId: (remember: boolean) => void;
  setSelectedOrganization: (organization: number | null) => void;
  setSelectedGroup: (groupId: number | null) => void;
  setOrganizationPermissions: (permissions: OrganizationPermissions) => void;
  setGroupPermissions: (permissions: GroupPermissions) => void;
  reset: () => void;
};

type Store = State & Actions;

const initialState: State = {
  rememberOrganizationId: false,
  selectedOrganizationId: null,
  organizationPermissions: {
    edit: false,
    delete: false,
    create_group: false,
    invite_members: false,
    remove_members: false,
  },

  selectedGroupId: null,
  groupPermissions: {
    edit: false,
    delete: false,
    create_event: false,
    invite_members: false,
    remove_members: false,
  },
};

export const useAppStore = create<Store>()(
  persist(
    (set) => ({
      ...initialState,
      setRememberOrganizationId: (remember: boolean) =>
        set({ rememberOrganizationId: remember }),
      setSelectedOrganization: (organizationId: number | null) =>
        set({ selectedOrganizationId: organizationId }),
      setSelectedGroup: (groupId: number | null) =>
        set({ selectedGroupId: groupId }),
      setOrganizationPermissions: (permissions: OrganizationPermissions) =>
        set({ organizationPermissions: permissions }),
      setGroupPermissions: (permissions: GroupPermissions) =>
        set({ groupPermissions: permissions }),
      reset: () => set(initialState),
    }),
    {
      name: "app-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        rememberOrganizationId: state.rememberOrganizationId,
        selectedOrganizationId: state.rememberOrganizationId
          ? state.selectedOrganizationId
          : null,
      }),
    },
  ),
);

//Selectors
export const useSelectedOrganizationIdSelector = () =>
  useAppStore((state) => state.selectedOrganizationId);

export const useSelectedGroupIdSelector = () =>
  useAppStore((state) => state.selectedGroupId);

export const useOrganizationPermissionsSelector = () =>
  useAppStore((state) => state.organizationPermissions);
export const useGroupPermissionsSelector = () =>
  useAppStore((state) => state.groupPermissions);

export const useRememberOrganizationIdSelector = () =>
  useAppStore((state) => state.rememberOrganizationId);

//Actions
export const useSetRememberOrganizationId = () =>
  useAppStore((state) => state.setRememberOrganizationId);
export const useSetSelectedOrganization = () =>
  useAppStore((state) => state.setSelectedOrganization);
export const useSetSelectedGroup = () =>
  useAppStore((state) => state.setSelectedGroup);
export const useResetAppStore = () => useAppStore((state) => state.reset);
export const useSetOrganizationPermissions = () =>
  useAppStore((state) => state.setOrganizationPermissions);
export const useSetGroupPermissions = () =>
  useAppStore((state) => state.setGroupPermissions);

export const useAppStoreHydrated = () => {
  const [hydrated, setHydrated] = useState(
    useAppStore.persist.hasHydrated(),
  );

  useEffect(() => {
    const unsubscribe = useAppStore.persist.onFinishHydration(() =>
      setHydrated(true),
    );
    setHydrated(useAppStore.persist.hasHydrated());
    return unsubscribe;
  }, []);

  return hydrated;
};
