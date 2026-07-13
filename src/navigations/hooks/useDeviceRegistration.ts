import { useEffect } from "react";

import { useRegisterDevice } from "@services/api/auth/mutations";
import {
  getPushToken,
  requestNotificationPermissions,
} from "@services/notifications";

export const useDeviceRegistration = () => {
  const { mutate: registerDevice } = useRegisterDevice();

  useEffect(() => {
    const register = async () => {
      const status = await requestNotificationPermissions();
      if (status !== "granted") return;

      const token = await getPushToken();
      registerDevice({ expo_push_token: token });
    };

    register();
  }, [registerDevice]);
};
