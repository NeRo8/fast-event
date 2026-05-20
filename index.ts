import "./src/themes/unistyles";

import { registerRootComponent } from "expo";
import * as Notifications from "expo-notifications";

import App from "./src/App";
import { registerBackgroundHandler } from "./src/services/firebase/messaging";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

registerBackgroundHandler();

registerRootComponent(App);
