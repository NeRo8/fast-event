import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type State = {
  rememberOrganizationId: boolean;
  selectedOrganizationId: number | null;
  selectedGroupId: number | null;
};

type Actions = {
  setRememberOrganizationId: (remember: boolean) => void;
  setSelectedOrganization: (organization: number | null) => void;
  setSelectedGroup: (groupId: number | null) => void;
  reset: () => void;
};

type Store = State & Actions;

const initialState: State = {
  rememberOrganizationId: false,
  selectedOrganizationId: null,
  selectedGroupId: null,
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
