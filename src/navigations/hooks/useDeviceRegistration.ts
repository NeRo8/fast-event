import { useEffect } from "react";

import { useRegisterDevice } from "@services/api/auth/mutations";
import {
  getFCMToken,
  requestNotificationPermissions,
} from "@services/firebase/messaging";

export const useDeviceRegistration = () => {
  const { mutate: registerDevice } = useRegisterDevice();

  useEffect(() => {
    const register = async () => {
      const status = await requestNotificationPermissions();
      if (status !== "granted") return;

      const token = await getFCMToken();

      registerDevice({ token });
    };

    register();
  }, [registerDevice]);
};
