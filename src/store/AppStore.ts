import { create } from "zustand";

type State = {
  selectedOrganizationId: number | null;
  selectedGroupId: number | null;
};

type Actions = {
  setSelectedOrganization: (organization: number | null) => void;
  setSelectedGroup: (groupId: number | null) => void;
  reset: () => void;
};

type Store = State & Actions;

const initialState: State = {
  selectedOrganizationId: null,
  selectedGroupId: null,
};

export const useAppStore = create<Store>((set) => ({
  ...initialState,
  setSelectedOrganization: (organizationId: number | null) =>
    set({ selectedOrganizationId: organizationId }),
  setSelectedGroup: (groupId: number | null) =>
    set({ selectedGroupId: groupId }),
  reset: () => set(initialState),
}));

export const useSelectedOrganizationIdSelector = () =>
  useAppStore((state) => state.selectedOrganizationId);

export const useSelectedGroupIdSelector = () =>
  useAppStore((state) => state.selectedGroupId);

export const useSetSelectedOrganization = () =>
  useAppStore((state) => state.setSelectedOrganization);
export const useSetSelectedGroup = () =>
  useAppStore((state) => state.setSelectedGroup);
export const useResetAppStore = () => useAppStore((state) => state.reset);
