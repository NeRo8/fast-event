import { Platform } from "react-native";

import * as Notifications from "expo-notifications";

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
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const requestNotificationPermissions = async () => {
  const existingPermissions = await Notifications.getPermissionsAsync();
  if (existingPermissions.status === "granted") {
    return existingPermissions.status;
  }

  const { status } = await Notifications.requestPermissionsAsync();
  return status;
};

export const getPushToken = async (): Promise<string> => {
  const { data } = await Notifications.getExpoPushTokenAsync();
  return data;
};
