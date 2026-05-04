import { ScrollView, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { SignInForm } from "@components/forms/SignInForm";
import { Text } from "@components/Text";

import { SignInScreenProps } from "@navigations/types";

export const SignInScreen = (_: SignInScreenProps) => {
  const { theme } = useUnistyles();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.hero}>
        <View style={styles.logo}>
          <Ionicons name="flash" size={32} color={theme.colors.onTint} />
        </View>
        <Text style={styles.appTitle}>FastEvent</Text>
        <Text style={styles.appSubtitle}>Sign in to continue</Text>
      </View>

      <SignInForm />
    </ScrollView>
  );
};

const styles = StyleSheet.create((theme, rt) => ({
  scroll: {
    flex: 1,
    backgroundColor: theme.colors.systemBackground,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: rt.insets.top + 48,
    paddingBottom: rt.insets.bottom + 24,
  },
  hero: {
    marginBottom: 48,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 16,
    borderCurve: "continuous",
    backgroundColor: theme.colors.tint,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    boxShadow: theme.colors.shadowLogo,
  },
  appTitle: {
    fontSize: 34,
    fontWeight: "700",
    color: theme.colors.label,
    marginBottom: 6,
  },
  appSubtitle: {
    fontSize: 17,
    color: theme.colors.secondaryLabel,
  },
}));
