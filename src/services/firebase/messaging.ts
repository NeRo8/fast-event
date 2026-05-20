import { Platform } from "react-native";

import {
  getMessaging,
  getToken,
  onMessage,
  setBackgroundMessageHandler,
} from "@react-native-firebase/messaging";
import * as Notifications from "expo-notifications";

const messaging = getMessaging();

if (Platform.OS === "android") {
  Notifications.setNotificationChannelAsync("default", {
    name: "Default",
    importance: Notifications.AndroidImportance.MAX,
    vibrationPattern: [0, 250, 250, 250],
    lightColor: "#FF231F7C",
  });
}

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowAlert: true,
    shouldShowList: true,
  }),
});

export const requestNotificationPermissions = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status;
};

export const getFCMToken = async () => {
  const token = await getToken(messaging);
  return token;
};

export const registerBackgroundHandler = () => {
  setBackgroundMessageHandler(messaging, async (remoteMessage) => {
    console.log("remoteMessage", remoteMessage);
  });
};

export const setupForegroundHandler = () => {
  const unsubscribe = onMessage(messaging, async (remoteMessage) => {
    const { notification, data } = remoteMessage;

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: notification?.title ?? (data?.title as string | undefined),
          body: notification?.body ?? (data?.body as string | undefined),
          data: data ?? {},
          ...(Platform.OS === "android" && { channelId: "default" }),
        },
        trigger: null,
      });
    } catch (e) {
      console.log("[Notifications] scheduleNotificationAsync error:", e);
    }
  });

  return unsubscribe;
};
