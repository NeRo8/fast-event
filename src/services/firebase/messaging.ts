import notifee, { AndroidImportance } from "@notifee/react-native";
import type { FirebaseMessagingTypes } from "@react-native-firebase/messaging";
import {
  AuthorizationStatus,
  getMessaging,
  getToken,
  hasPermission,
  onMessage,
  requestPermission,
  setBackgroundMessageHandler,
} from "@react-native-firebase/messaging";

const messaging = getMessaging();

const ANDROID_CHANNEL_ID = "default";

async function displayNotification(
  remoteMessage: FirebaseMessagingTypes.RemoteMessage,
) {
  await notifee.createChannel({
    id: ANDROID_CHANNEL_ID,
    name: "Default Notifications",
    importance: AndroidImportance.HIGH,
  });

  await notifee.displayNotification({
    title: remoteMessage.notification?.title,
    body: remoteMessage.notification?.body,
    data: remoteMessage.data,
    android: {
      channelId: ANDROID_CHANNEL_ID,
      pressAction: { id: "default" },
    },
  });
}

export async function requestUserPermission(): Promise<boolean> {
  const currentStatus = await hasPermission(messaging);

  if (
    currentStatus === AuthorizationStatus.AUTHORIZED ||
    currentStatus === AuthorizationStatus.PROVISIONAL
  ) {
    return true;
  }

  const authStatus = await requestPermission(messaging);
  return (
    authStatus === AuthorizationStatus.AUTHORIZED ||
    authStatus === AuthorizationStatus.PROVISIONAL
  );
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

// Must be called outside the React component tree (at module level in the entry file)
export function registerBackgroundHandler(): void {
  setBackgroundMessageHandler(messaging, async (remoteMessage) => {
    await displayNotification(remoteMessage);
  });
}
