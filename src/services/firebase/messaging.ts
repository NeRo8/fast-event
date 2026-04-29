import { Platform } from "react-native";

import type { FirebaseMessagingTypes } from "@react-native-firebase/messaging";
import {
  getMessaging,
  getToken,
  onMessage,
  setBackgroundMessageHandler,
} from "@react-native-firebase/messaging";
import * as Notifications from "expo-notifications";

const messaging = getMessaging();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

async function displayNotification(
  remoteMessage: FirebaseMessagingTypes.RemoteMessage,
) {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default Notifications",
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: remoteMessage.notification?.title,
      body: remoteMessage.notification?.body,
      data: remoteMessage.data,
    },
    trigger: null,
  });
}

export async function requestUserPermission(): Promise<boolean> {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
}

export async function getFCMToken(): Promise<string | null> {
  try {
    return await getToken(messaging);
  } catch (error) {
    console.error("Failed to get FCM token:", error);
    return null;
  }
}

export function setupForegroundHandler(): () => void {
  return onMessage(messaging, async (remoteMessage) => {
    await displayNotification(remoteMessage);
  });
}

export function registerBackgroundHandler(): void {
  setBackgroundMessageHandler(messaging, async (remoteMessage) => {
    await displayNotification(remoteMessage);
  });
}
