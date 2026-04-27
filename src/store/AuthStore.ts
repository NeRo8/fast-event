import { create } from "zustand";

type State = {
  isAuthenticated: boolean;
  accessToken: string | null;
  refreshToken: string | null;
};

type Actions = {
  setCredentials: (accessToken: string, refreshToken: string) => void;
  reset: () => void;
};

type Store = State & Actions;

const initialState: State = {
  isAuthenticated: false,
  accessToken: null,
  refreshToken: null,
};

export const useAuthStore = create<Store>((set) => ({
  ...initialState,
  setCredentials: (accessToken: string, refreshToken: string) =>
    set({
      accessToken,
      refreshToken,
      isAuthenticated: !!accessToken && !!refreshToken,
    }),
  reset: () => set(initialState),
}));

export const useIsAuthenticatedSelector = () =>
  useAuthStore((state) => state.isAuthenticated);
export const useAccessTokenSelector = () =>
  useAuthStore((state) => state.accessToken);
export const useRefreshTokenSelector = () =>
  useAuthStore((state) => state.refreshToken);

export const useSetCredentials = () =>
  useAuthStore((state) => state.setCredentials);
export const useResetAuthStore = () => useAuthStore((state) => state.reset);
