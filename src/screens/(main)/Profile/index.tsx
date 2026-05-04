import { Pressable, ScrollView, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

import { ProfileCompositeScreenProps } from "@navigations/types";

import { useOrganization } from "@services/api/organizations/queries";
import { useProfile } from "@services/api/profile/queries";

import { useSelectedOrganizationIdSelector } from "@store/AppStore";

import { logout } from "@utils/logout";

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
  const { theme } = useUnistyles();
  if (!value) return null;
  return (
    <View style={[styles.infoRow, isLast && styles.infoRowLast]}>
      <View style={styles.infoIconWrap}>
        <Ionicons name={icon} size={16} color={theme.colors.tint} />
      </View>
      <View style={styles.infoText}>
        <Text variant="labelSmall" style={styles.infoLabel}>
          {label}
        </Text>
        <Text variant="body" style={styles.infoValue}>
          {value}
        </Text>
      </View>
    </View>
  );
};

const SectionHeader = ({ title }: { title: string }) => (
  <Text variant="labelSmall" style={styles.sectionHeader}>
    {title}
  </Text>
);

export const ProfileScreen = ({ navigation }: ProfileCompositeScreenProps) => {
  const selectedOrganizationId = useSelectedOrganizationIdSelector();
  const { data: profile } = useProfile();
  const { data: organization } = useOrganization(selectedOrganizationId);
  const { theme } = useUnistyles();

  const fullName =
    profile?.first_name && profile?.last_name
      ? `${profile.first_name} ${profile.last_name}`
      : null;

  const initials = fullName
    ? `${profile!.first_name![0]}${profile!.last_name![0]}`.toUpperCase()
    : (profile?.username?.[0]?.toUpperCase() ?? "?");

  const handleSignOut = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    logout();
  };

  const handleChangeOrganization = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    navigation.navigate("ChooseOrganization");
  };

  const hasContactInfo = profile?.email || profile?.phone_number;

  return (
    <ScrollView style={styles.scroll}>
      <View style={styles.hero}>
        <View style={styles.avatarCircle}>
          <Text variant="headerLarge" style={styles.avatarText}>
            {initials}
          </Text>
        </View>
        {!!fullName && (
          <Text variant="subHeaderLarge" style={styles.fullName}>
            {fullName}
          </Text>
        )}
        <Text variant="labelMedium" style={styles.username}>
          @{profile?.username}
        </Text>
      </View>

      <View style={styles.body}>
        {hasContactInfo && (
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
        )}

        <SectionHeader title="Organization" />
        <View style={styles.card}>
          <View style={styles.orgRow}>
            <View style={styles.orgIconWrap}>
              <Ionicons
                name="business-outline"
                size={18}
                color={theme.colors.tint}
              />
            </View>
            <View style={styles.orgText}>
              <Text variant="subHeaderSmall" style={styles.orgName}>
                {organization?.name ?? "—"}
              </Text>
              {!!organization?.description && (
                <Text
                  variant="description"
                  style={styles.orgDescription}
                  numberOfLines={2}
                >
                  {organization.description}
                </Text>
              )}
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
            <Text variant="body" style={styles.changeOrgText}>
              Switch organization
            </Text>
            <Ionicons
              name="chevron-forward"
              size={16}
              color={theme.colors.tint}
            />
          </Pressable>
        </View>

        <SectionHeader title="Account" />
        <Pressable
          onPress={handleSignOut}
          style={({ pressed }) => [
            styles.signOutButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons
            name="log-out-outline"
            size={18}
            color={theme.colors.error}
          />
          <Text variant="subHeaderSmall" style={styles.signOutText}>
            Sign Out
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create((theme) => ({
  scroll: {
    flex: 1,
    backgroundColor: theme.colors.tertiarySystemBackground,
  },

  hero: {
    backgroundColor: theme.colors.tint,
    alignItems: "center",
    paddingTop: 36,
    paddingBottom: 40,
    gap: 4,
  },
  avatarCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: theme.colors.onTintAlpha25,
    borderWidth: 3,
    borderColor: theme.colors.onTintAlpha60,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  avatarText: {
    color: theme.colors.onTint,
  },
  fullName: {
    color: theme.colors.onTint,
  },
  username: {
    color: theme.colors.onTintAlpha75,
  },

  body: {
    padding: 16,
    gap: 6,
    marginTop: -16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: theme.colors.tertiarySystemBackground,
  },

  sectionHeader: {
    color: theme.colors.tertiaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 12,
    marginBottom: 4,
    paddingHorizontal: 4,
  },

  card: {
    backgroundColor: theme.colors.systemBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    overflow: "hidden",
    boxShadow: theme.colors.shadowCard,
  },
  cardDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.separator,
    marginLeft: 16,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 13,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  infoRowLast: {
    borderBottomWidth: 0,
  },
  infoIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderCurve: "continuous",
    backgroundColor: theme.colors.tintAlpha08,
    alignItems: "center",
    justifyContent: "center",
  },
  infoText: {
    flex: 1,
    gap: 1,
  },
  infoLabel: {
    color: theme.colors.tertiaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },
  infoValue: {
    color: theme.colors.label,
  },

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
    backgroundColor: theme.colors.tintAlpha08,
    alignItems: "center",
    justifyContent: "center",
  },
  orgText: {
    flex: 1,
    gap: 2,
  },
  orgName: {
    color: theme.colors.secondaryLabel,
  },
  orgDescription: {
    color: theme.colors.secondaryLabel,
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
    color: theme.colors.tint,
  },

  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 50,
    backgroundColor: theme.colors.systemBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    boxShadow: theme.colors.shadowCard,
    marginTop: 4,
  },
  signOutText: {
    color: theme.colors.error,
  },

  pressed: {
    opacity: 0.6,
  },
}));
