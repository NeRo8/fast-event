import { colors } from "@/src/constants/colors";
import { ProfileCompositeScreenProps } from "@/src/navigations/types";
import { useProfile } from "@/src/services/api/profile/queries";
import { useResetAuthStore } from "@/src/store/AuthStore";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const InfoRow = ({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string | undefined | null;
}) => {
  if (!value) return null;
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIconWrap}>
        <Ionicons name={icon} size={18} color={colors.tint} />
      </View>
      <View style={styles.infoText}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
};

export const ProfileScreen = ({ navigation }: ProfileCompositeScreenProps) => {
  const { data: profile } = useProfile();
  const resetAuth = useResetAuthStore();
  const insets = useSafeAreaInsets();

  const fullName =
    profile?.first_name && profile?.last_name
      ? `${profile.first_name} ${profile.last_name}`
      : null;

  const initials = fullName
    ? `${profile!.first_name![0]}${profile!.last_name![0]}`.toUpperCase()
    : (profile?.username?.[0]?.toUpperCase() ?? "?");

  const handleSignOut = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    resetAuth();
  };

  const handleChangeOrganization = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    navigation.navigate("ChooseOrganization");
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: insets.bottom + 24 },
      ]}
      contentInsetAdjustmentBehavior="automatic"
    >
      <View style={styles.heroCard}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        {fullName ? <Text style={styles.fullName}>{fullName}</Text> : null}
        <Text style={styles.username}>@{profile?.username}</Text>
      </View>

      <View style={styles.infoCard}>
        <InfoRow icon="mail-outline" label="Email" value={profile?.email} />
        <InfoRow
          icon="call-outline"
          label="Phone"
          value={profile?.phone_number}
        />
      </View>

      <View style={styles.contentBlock}>
        <Pressable
          onPress={handleChangeOrganization}
          style={({ pressed }) => [
            styles.signOutButton,
            pressed && styles.signOutButtonPressed,
          ]}
        >
          <Text style={styles.signOutText}>Change organization</Text>
        </Pressable>
      </View>

      <Pressable
        onPress={handleSignOut}
        style={({ pressed }) => [
          styles.signOutButton,
          pressed && styles.signOutButtonPressed,
        ]}
      >
        <Ionicons name="log-out-outline" size={20} color="#FF3B30" />
        <Text style={styles.signOutText}>Sign Out</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.systemBackground,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  heroCard: {
    backgroundColor: colors.secondarySystemBackground,
    borderRadius: 20,
    borderCurve: "continuous",
    alignItems: "center",
    paddingVertical: 28,
    paddingHorizontal: 24,
    gap: 6,
    boxShadow: colors.shadowCard,
  },
  contentBlock: {
    flex: 1,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.tint,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  avatarText: {
    fontSize: 30,
    fontWeight: "700",
    color: colors.onTint,
  },
  fullName: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.label,
  },
  username: {
    fontSize: 15,
    color: colors.secondaryLabel,
  },
  infoCard: {
    backgroundColor: colors.secondarySystemBackground,
    borderRadius: 16,
    borderCurve: "continuous",
    overflow: "hidden",
    boxShadow: colors.shadowCard,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.separator,
  },
  infoIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 8,
    borderCurve: "continuous",
    backgroundColor: "rgba(0, 122, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  infoText: {
    flex: 1,
    gap: 2,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.tertiaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  infoValue: {
    fontSize: 15,
    color: colors.label,
  },
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 52,
    backgroundColor: colors.secondarySystemBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    boxShadow: colors.shadowCard,
  },
  signOutButtonPressed: {
    opacity: 0.7,
  },
  signOutText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#FF3B30",
  },
});
