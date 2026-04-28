import { colors } from "@/src/constants/colors";
import { SignInScreenProps } from "@/src/navigations/types";
import { useSignIn } from "@/src/services/api/auth/mutations";
import { useSetCredentials } from "@/src/store/AuthStore";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const useLogin = () => {
  const [username, setUsername] = useState("artur.duchenko@gmail.com");
  const [password, setPassword] = useState("adminadmin");
  const [error, setError] = useState<string | null>(null);
  const { mutateAsync: signIn, isPending } = useSignIn();
  const setCredentials = useSetCredentials();

  const handleSignIn = async () => {
    setError(null);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      const { access, refresh } = await signIn({ username, password });
      setCredentials(access, refresh);
    } catch {
      setError("Invalid username or password.");
    }
  };

  return {
    username,
    password,
    setUsername,
    setPassword,
    handleSignIn,
    isPending,
    error,
  };
};

export const SignInScreen = (_: SignInScreenProps) => {
  const {
    username,
    password,
    setUsername,
    setPassword,
    handleSignIn,
    isPending,
    error,
  } = useLogin();
  const insets = useSafeAreaInsets();

  const scrollContentStyle = useMemo(
    () => ({
      paddingTop: insets.top + 48,
      paddingBottom: insets.bottom + 24,
    }),
    [insets.top, insets.bottom],
  );

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.scrollContent, scrollContentStyle]}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.hero}>
        <View style={styles.logo}>
          <Ionicons name="flash" size={32} color={colors.onTint} />
        </View>
        <Text style={styles.appTitle}>FastEvent</Text>
        <Text style={styles.appSubtitle}>Sign in to continue</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Username</Text>
          <View style={styles.inputRow}>
            <Ionicons
              name="person-outline"
              size={20}
              color={colors.tertiaryLabel}
            />
            <TextInput
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="username"
              placeholderTextColor={colors.placeholderText}
              value={username}
              onChangeText={setUsername}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Password</Text>
          <View style={styles.inputRow}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color={colors.tertiaryLabel}
            />
            <TextInput
              autoCapitalize="none"
              secureTextEntry
              placeholder="••••••••"
              placeholderTextColor={colors.placeholderText}
              value={password}
              onChangeText={setPassword}
              style={styles.input}
            />
          </View>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Pressable
          onPress={handleSignIn}
          disabled={isPending}
          style={({ pressed }) => [
            styles.signInButton,
            (pressed || isPending) && styles.signInButtonPressed,
          ]}
        >
          {isPending ? (
            <ActivityIndicator color={colors.onTint} />
          ) : (
            <Text style={styles.signInButtonText}>Sign In</Text>
          )}
        </Pressable>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.systemBackground,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  hero: {
    marginBottom: 48,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 16,
    borderCurve: "continuous",
    backgroundColor: colors.tint,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    boxShadow: colors.shadowLogo,
  },
  appTitle: {
    fontSize: 34,
    fontWeight: "700",
    color: colors.label,
    marginBottom: 6,
  },
  appSubtitle: {
    fontSize: 17,
    color: colors.secondaryLabel,
  },
  form: {
    gap: 14,
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.secondaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    backgroundColor: colors.secondarySystemBackground,
    borderRadius: 12,
    borderCurve: "continuous",
    paddingHorizontal: 14,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 17,
    color: colors.label,
  },
  errorText: {
    fontSize: 14,
    color: "#FF3B30",
    textAlign: "center",
  },
  signInButton: {
    height: 52,
    backgroundColor: colors.tint,
    borderRadius: 12,
    borderCurve: "continuous",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    boxShadow: colors.shadowPrimaryButton,
  },
  signInButtonPressed: {
    opacity: 0.75,
  },
  signInButtonText: {
    color: colors.onTint,
    fontSize: 17,
    fontWeight: "600",
  },
});
