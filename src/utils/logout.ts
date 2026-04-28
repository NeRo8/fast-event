import { useAppStore } from "@store/AppStore";
import { useAuthStore } from "@store/AuthStore";

export const logout = () => {
  try {
    const resetAuth = useAuthStore.getState().reset;
    const resetApp = useAppStore.getState().reset;

    resetAuth();
    resetApp();
  } catch (error) {
    console.error(error);
  }
};
