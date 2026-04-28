import { useMemo } from "react";

import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SignInForm } from "@components/forms/SignInForm";

import { SignInScreenProps } from "@navigations/types";

import { colors } from "@constants/colors";

export const SignInScreen = (_: SignInScreenProps) => {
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

      <SignInForm />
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
});
