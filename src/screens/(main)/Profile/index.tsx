import { colors } from "@/src/constants/colors";
import { ProfileCompositeScreenProps } from "@/src/navigations/types";
import { useOrganization } from "@/src/services/api/organizations/queries";
import { useProfile } from "@/src/services/api/profile/queries";
import { useSelectedOrganizationIdSelector } from "@/src/store/AppStore";
import { useResetAuthStore } from "@/src/store/AuthStore";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const InfoRow = ({
  icon,
  label,
  value,
  isLast,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string | undefined | null;
  isLast?: boolean;
}) => {
  if (!value) return null;
  return (
    <View style={[styles.infoRow, isLast && styles.infoRowLast]}>
      <View style={styles.infoIconWrap}>
        <Ionicons name={icon} size={16} color={colors.tint} />
      </View>
      <View style={styles.infoText}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
};

const SectionHeader = ({ title }: { title: string }) => (
  <Text style={styles.sectionHeader}>{title}</Text>
);

export const ProfileScreen = ({ navigation }: ProfileCompositeScreenProps) => {
  const selectedOrganizationId = useSelectedOrganizationIdSelector();
  const { data: profile } = useProfile();
  const { data: organization } = useOrganization(selectedOrganizationId);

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

  const hasContactInfo = profile?.email || profile?.phone_number;

  return (
    <ScrollView style={styles.scroll}>
      {/* Hero */}
      <View style={styles.hero}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        {fullName ? <Text style={styles.fullName}>{fullName}</Text> : null}
        <Text style={styles.username}>@{profile?.username}</Text>
      </View>

      <View style={styles.body}>
        {/* Contact */}
        {hasContactInfo ? (
          <>
            <SectionHeader title="Contact" />
            <View style={styles.card}>
              <InfoRow
                icon="mail-outline"
                label="Email"
                value={profile?.email}
              />
              <InfoRow
                icon="call-outline"
                label="Phone"
                value={profile?.phone_number}
                isLast
              />
            </View>
          </>
        ) : null}

        {/* Organization */}
        <SectionHeader title="Organization" />
        <View style={styles.card}>
          <View style={styles.orgRow}>
            <View style={styles.orgIconWrap}>
              <Ionicons name="business-outline" size={18} color={colors.tint} />
            </View>
            <View style={styles.orgText}>
              <Text style={styles.orgName}>{organization?.name ?? "—"}</Text>
              {organization?.description ? (
                <Text style={styles.orgDescription} numberOfLines={2}>
                  {organization.description}
                </Text>
              ) : null}
            </View>
          </View>
          <View style={styles.cardDivider} />
          <Pressable
            onPress={handleChangeOrganization}
            style={({ pressed }) => [
              styles.changeOrgRow,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.changeOrgText}>Switch organization</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.tint} />
          </Pressable>
        </View>

        {/* Sign out */}
        <SectionHeader title="Account" />
        <Pressable
          onPress={handleSignOut}
          style={({ pressed }) => [
            styles.signOutButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons name="log-out-outline" size={18} color="#FF3B30" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.tertiarySystemBackground,
  },

  /* ── Hero ── */
  hero: {
    backgroundColor: colors.tint,
    alignItems: "center",
    paddingTop: 36,
    paddingBottom: 40,
    gap: 4,
  },
  avatarCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "rgba(255,255,255,0.25)",
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.6)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  avatarText: {
    fontSize: 34,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  fullName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  username: {
    fontSize: 14,
    color: "rgba(255,255,255,0.75)",
  },

  /* ── Body ── */
  body: {
    padding: 16,
    gap: 6,
    marginTop: -16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: colors.tertiarySystemBackground,
  },

  sectionHeader: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.tertiaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 12,
    marginBottom: 4,
    paddingHorizontal: 4,
  },

  /* ── Card ── */
  card: {
    backgroundColor: colors.systemBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    overflow: "hidden",
    boxShadow: colors.shadowCard,
  },
  cardDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.separator,
    marginLeft: 16,
  },

  /* ── Info rows ── */
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 13,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.separator,
  },
  infoRowLast: {
    borderBottomWidth: 0,
  },
  infoIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderCurve: "continuous",
    backgroundColor: "rgba(0, 122, 255, 0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  infoText: {
    flex: 1,
    gap: 1,
  },
  infoLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.tertiaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },
  infoValue: {
    fontSize: 15,
    color: colors.label,
  },

  /* ── Organization ── */
  orgRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  orgIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderCurve: "continuous",
    backgroundColor: "rgba(0, 122, 255, 0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  orgText: {
    flex: 1,
    gap: 2,
  },
  orgName: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.label,
  },
  orgDescription: {
    fontSize: 13,
    color: colors.secondaryLabel,
    lineHeight: 18,
  },
  changeOrgRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  changeOrgText: {
    fontSize: 15,
    color: colors.tint,
  },

  /* ── Sign out ── */
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 50,
    backgroundColor: colors.systemBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    boxShadow: colors.shadowCard,
    marginTop: 4,
  },
  signOutText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FF3B30",
  },

  pressed: {
    opacity: 0.6,
  },
});
