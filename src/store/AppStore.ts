import { create } from "zustand";

type State = {
  selectedOrganizationId: number | null;
};

type Actions = {
  setSelectedOrganization: (organization: number | null) => void;
  reset: () => void;
};

type Store = State & Actions;

const initialState: State = {
  selectedOrganizationId: null,
};

export const useAppStore = create<Store>((set) => ({
  ...initialState,
  setSelectedOrganization: (organizationId: number | null) =>
    set({ selectedOrganizationId: organizationId }),
  reset: () => set(initialState),
}));

export const useSelectedOrganizationIdSelector = () =>
  useAppStore((state) => state.selectedOrganizationId);

export const useSetSelectedOrganization = () =>
  useAppStore((state) => state.setSelectedOrganization);
export const useResetAppStore = () => useAppStore((state) => state.reset);
