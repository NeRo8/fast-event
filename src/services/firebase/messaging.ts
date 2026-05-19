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
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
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
    const { notification, data } = remoteMessage;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: notification?.title ?? (data?.title as string | undefined),
        body: notification?.body ?? (data?.body as string | undefined),
        data: data ?? {},
      },
      trigger: null,
    });
  });
};

export const setupForegroundHandler = () => {
  const unsubscribe = onMessage(messaging, async (remoteMessage) => {
    const { notification, data } = remoteMessage;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: notification?.title ?? (data?.title as string | undefined),
        body: notification?.body ?? (data?.body as string | undefined),
        data: data ?? {},
      },
      trigger: null,
    });
  });

  return unsubscribe;
};
