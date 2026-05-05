import { memo } from "react";

import { View } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import { CallButton } from "@components/buttons/CallButton";
import { SkeletonPulse } from "@components/SkeletonPulse";

import { MemberAvatarCol } from "./widgets/MemberAvatarCol";
import { MemberInfoBlock } from "./widgets/MemberInfoBlock";
import { MemberRole } from "./widgets/memberTypes";

export const MemberItemSkeleton = ({ delayMs = 0 }: { delayMs?: number }) => (
  <SkeletonPulse delayMs={delayMs}>
    <View style={skeletonStyles.card}>
      <View style={skeletonStyles.avatarCol}>
        <View style={skeletonStyles.avatar} />
        <View style={skeletonStyles.roleBadge} />
      </View>
      <View style={skeletonStyles.info}>
        <View style={[skeletonStyles.line, { width: "65%" }]} />
        <View style={[skeletonStyles.line, { width: "45%" }]} />
        <View style={[skeletonStyles.line, { width: "55%", marginTop: 2 }]} />
      </View>
    </View>
  </SkeletonPulse>
);

const skeletonStyles = StyleSheet.create((theme) => ({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 14,
    gap: 12,
    boxShadow: theme.colors.shadowCard,
  },
  avatarCol: {
    alignItems: "center",
    gap: 6,
    flexShrink: 0,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: theme.colors.separator,
  },
  roleBadge: {
    width: 48,
    height: 18,
    borderRadius: 5,
    backgroundColor: theme.colors.separator,
  },
  info: {
    flex: 1,
    gap: 5,
  },
  line: {
    height: 13,
    borderRadius: 4,
    backgroundColor: theme.colors.separator,
  },
}));

export interface MemberItemProps {
  firstName?: string | null;
  lastName?: string | null;
  username: string;
  joined_at: string;
  role: MemberRole;
  phoneNumber: string | undefined;
}

export const MemberItem = memo(function MemberItem({
  firstName,
  lastName,
  username,
  joined_at,
  role,
  phoneNumber,
}: MemberItemProps) {
  return (
    <View style={styles.card}>
      <MemberAvatarCol
        firstName={firstName}
        lastName={lastName}
        username={username}
        joinedAt={joined_at}
        role={role}
      />
      <MemberInfoBlock
        firstName={firstName}
        lastName={lastName}
        username={username}
        joinedAt={joined_at}
        phoneNumber={phoneNumber}
      />
      {!!phoneNumber && <CallButton phoneNumber={phoneNumber} />}
    </View>
  );
});

const styles = StyleSheet.create((theme) => ({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 14,
    gap: 12,
    boxShadow: theme.colors.shadowCard,
  },
}));
