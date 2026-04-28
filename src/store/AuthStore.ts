import * as SecureStore from "expo-secure-store";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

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

const secureStorage = createJSONStorage(() => ({
  getItem: (key: string) => SecureStore.getItemAsync(key),
  setItem: (key: string, value: string) => SecureStore.setItemAsync(key, value),
  removeItem: (key: string) => SecureStore.deleteItemAsync(key),
}));

export const useAuthStore = create<Store>()(
  persist(
    (set) => ({
      ...initialState,
      setCredentials: (accessToken: string, refreshToken: string) =>
        set({
          accessToken,
          refreshToken,
          isAuthenticated: !!accessToken && !!refreshToken,
        }),
      reset: () => set(initialState),
    }),
    {
      name: "auth-storage",
      storage: secureStorage,
    },
  ),
);

export const useIsAuthenticatedSelector = () =>
  useAuthStore((state) => state.isAuthenticated);
export const useAccessTokenSelector = () =>
  useAuthStore((state) => state.accessToken);
export const useRefreshTokenSelector = () =>
  useAuthStore((state) => state.refreshToken);

export const useSetCredentials = () =>
  useAuthStore((state) => state.setCredentials);
export const useResetAuthStore = () => useAuthStore((state) => state.reset);
