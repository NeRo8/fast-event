import { useCallback, useEffect, useState } from "react";

import { View } from "react-native";

import { QueryClientProvider } from "@tanstack/react-query";
import { registerRootComponent } from "expo";
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { RootNavigation } from "./navigations";
import { queryClient } from "./services/api/client";
import {
  getFCMToken,
  registerBackgroundHandler,
  requestUserPermission,
  setupForegroundHandler,
} from "./services/firebase/messaging";

SplashScreen.preventAutoHideAsync();
registerBackgroundHandler();

const App = () => {
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      await requestUserPermission().then((granted) => {
        if (granted) getFCMToken().then((token) => {
          if (token) console.log("FCM Token:", token);
        });
      });
      setAppReady(true);
    }
    prepare();

    return setupForegroundHandler();
  }, []);

  const onLayout = useCallback(async () => {
    if (appReady) await SplashScreen.hideAsync();
  }, [appReady]);

  if (!appReady) return null;

  return (
    <View style={{ flex: 1 }} onLayout={onLayout}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <RootNavigation />
        </QueryClientProvider>
      </SafeAreaProvider>
    </View>
  );
};

registerRootComponent(App);
