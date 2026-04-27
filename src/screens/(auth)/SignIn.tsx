import { useSignIn } from "@/src/services/api/auth/mutations";
import { useSetCredentials } from "@/src/store/AuthStore";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useState } from "react";
import {
  ActivityIndicator,
  PlatformColor,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const useLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { mutateAsync: signIn, isPending } = useSignIn();
  const setCredentials = useSetCredentials();

  const handleSignIn = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const { access, refresh } = await signIn({
      username: email,
      password,
      access: "",
      refresh: "",
    });
    setCredentials(access, refresh);
  };

  return { email, password, setEmail, setPassword, handleSignIn, isPending };
};

export const SignInScreen = () => {
  const { email, password, setEmail, setPassword, handleSignIn, isPending } = useLogin();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: PlatformColor("systemBackground") }}
      contentContainerStyle={{
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: insets.top + 48,
        paddingBottom: insets.bottom + 24,
      }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={{ marginBottom: 48 }}>
        <View
          style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            borderCurve: "continuous",
            backgroundColor: "#007AFF",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 20,
            boxShadow: "0 4px 16px rgba(0, 122, 255, 0.35)",
          }}
        >
          <Ionicons name="flash" size={32} color="white" />
        </View>
        <Text
          style={{
            fontSize: 34,
            fontWeight: "700",
            color: PlatformColor("label"),
            marginBottom: 6,
          }}
        >
          FastEvent
        </Text>
        <Text style={{ fontSize: 17, color: PlatformColor("secondaryLabel") }}>
          Sign in to continue
        </Text>
      </View>

      <View style={{ gap: 14 }}>
        <View style={{ gap: 6 }}>
          <Text
            style={{
              fontSize: 13,
              fontWeight: "600",
              color: PlatformColor("secondaryLabel"),
              textTransform: "uppercase",
              letterSpacing: 0.6,
            }}
          >
            Email
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              height: 52,
              backgroundColor: PlatformColor("secondarySystemBackground"),
              borderRadius: 12,
              borderCurve: "continuous",
              paddingHorizontal: 14,
              gap: 10,
            }}
          >
            <Ionicons name="mail-outline" size={20} color={PlatformColor("tertiaryLabel") as any} />
            <TextInput
              autoCapitalize="none"
              placeholder="you@example.com"
              placeholderTextColor={PlatformColor("placeholderText") as any}
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              style={{
                flex: 1,
                fontSize: 17,
                color: PlatformColor("label") as any,
              }}
            />
          </View>
        </View>

        <View style={{ gap: 6 }}>
          <Text
            style={{
              fontSize: 13,
              fontWeight: "600",
              color: PlatformColor("secondaryLabel"),
              textTransform: "uppercase",
              letterSpacing: 0.6,
            }}
          >
            Password
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              height: 52,
              backgroundColor: PlatformColor("secondarySystemBackground"),
              borderRadius: 12,
              borderCurve: "continuous",
              paddingHorizontal: 14,
              gap: 10,
            }}
          >
            <Ionicons name="lock-closed-outline" size={20} color={PlatformColor("tertiaryLabel") as any} />
            <TextInput
              autoCapitalize="none"
              secureTextEntry
              placeholder="••••••••"
              placeholderTextColor={PlatformColor("placeholderText") as any}
              value={password}
              onChangeText={setPassword}
              style={{
                flex: 1,
                fontSize: 17,
                color: PlatformColor("label") as any,
              }}
            />
          </View>
        </View>

        <Pressable
          onPress={handleSignIn}
          disabled={isPending}
          style={({ pressed }) => ({
            height: 52,
            backgroundColor: "#007AFF",
            borderRadius: 12,
            borderCurve: "continuous",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 8,
            opacity: pressed || isPending ? 0.75 : 1,
            boxShadow: "0 4px 12px rgba(0, 122, 255, 0.3)",
          })}
        >
          {isPending ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={{ color: "white", fontSize: 17, fontWeight: "600" }}>
              Sign In
            </Text>
          )}
        </Pressable>
      </View>
    </ScrollView>
  );
};
