import { ScrollView, View } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import { Text } from "@components/Text";

import { ProfileCompositeScreenProps } from "@navigations/types";

import { ContactCard } from "./widget/ContactCard";
import { OrganizationCard } from "./widget/OrganizationCard";
import { ProfileInfoBlock } from "./widget/ProfileInfoBlock";
import { SignOutButton } from "./widget/SignOutButton";

const SectionHeader = ({ title }: { title: string }) => (
  <Text variant="labelSmall" style={styles.sectionHeader}>
    {title}
  </Text>
);

export const ProfileScreen = (_: ProfileCompositeScreenProps) => {
  return (
    <ScrollView style={styles.scroll}>
      <ProfileInfoBlock />

      <View style={styles.body}>
        <ContactCard />

        <SectionHeader title="Organization" />
        <OrganizationCard />

        <SectionHeader title="Account" />
        <SignOutButton />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create((theme) => ({
  scroll: {
    flex: 1,
    backgroundColor: theme.colors.tertiarySystemBackground,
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
}));
