import { useEffect } from "react";

import { useRegisterDevice } from "@services/api/auth/mutations";
import {
  getFCMToken,
  requestUserPermission,
} from "@services/firebase/messaging";

export const useDeviceRegistration = () => {
  const { mutateAsync: registerDevice } = useRegisterDevice();

  useEffect(() => {
    async function prepare() {
      const granted = await requestUserPermission();
      if (!granted) return;

      const token = await getFCMToken();
      if (!token) return;

      await registerDevice({ token });
    }

    prepare();
  }, [registerDevice]);
};
