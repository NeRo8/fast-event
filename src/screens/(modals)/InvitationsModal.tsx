import { ListRenderItemInfo, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { EmptyList } from "@components/EmptyList";
import { ItemList } from "@components/ItemList";
import { Text } from "@components/Text";

import { useOrganizationInvitations } from "@services/api/organizations/queries";
import { OrganizationInvitation } from "@services/api/organizations/types";

import { formatDateShort } from "@utils/format";

type Status = OrganizationInvitation["status"];
type Role = NonNullable<OrganizationInvitation["role"]>;

const ROLE_LABEL: Record<Role, string> = {
  org_admin: "Org Admin",
  manager: "Manager",
  worker: "Worker",
};

const STATUS_LABEL: Record<Status, string> = {
  pending: "Pending",
  accepted: "Accepted",
  declined: "Declined",
};

const StatusBadge = ({ status }: { status: Status }) => {
  const { theme } = useUnistyles();

  const config: Record<Status, { color: string; bg: string; icon: React.ComponentProps<typeof Ionicons>["name"] }> = {
    pending: {
      color: theme.colors.warning,
      bg: "rgba(255, 149, 0, 0.12)",
      icon: "time-outline",
    },
    accepted: {
      color: theme.colors.success,
      bg: theme.colors.successMutedBg,
      icon: "checkmark-circle-outline",
    },
    declined: {
      color: theme.colors.error,
      bg: "rgba(255, 59, 48, 0.12)",
      icon: "close-circle-outline",
    },
  };

  const { color, bg, icon } = config[status];

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Ionicons name={icon} size={12} color={color} />
      <Text variant="labelSmall" style={[styles.badgeText, { color }]}>
        {STATUS_LABEL[status]}
      </Text>
    </View>
  );
};

const InvitationItem = ({ item }: { item: OrganizationInvitation }) => {
  const { theme } = useUnistyles();

  return (
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        <Ionicons
          name="mail-outline"
          size={20}
          color={theme.colors.tint}
        />
      </View>

      <View style={styles.content}>
        <View style={styles.row}>
          <Text variant="subHeaderSmall" style={styles.email} numberOfLines={1}>
            {item.email}
          </Text>
          <StatusBadge status={item.status} />
        </View>

        <View style={styles.meta}>
          {item.role && (
            <View style={styles.roleTag}>
              <Text variant="labelSmall" style={styles.roleText}>
                {ROLE_LABEL[item.role]}
              </Text>
            </View>
          )}
          <Text variant="labelSmall" style={styles.date}>
            {formatDateShort(item.created_at)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const SkeletonItem = () => (
  <View style={styles.card}>
    <View style={[styles.iconWrap, styles.skeleton]} />
    <View style={styles.content}>
      <View style={styles.row}>
        <View style={[styles.skeletonLine, { width: "55%" }]} />
        <View style={[styles.skeletonLine, { width: 72, height: 22, borderRadius: 11 }]} />
      </View>
      <View style={[styles.meta, { marginTop: 8 }]}>
        <View style={[styles.skeletonLine, { width: 64, height: 18, borderRadius: 6 }]} />
        <View style={[styles.skeletonLine, { width: 80 }]} />
      </View>
    </View>
  </View>
);

const renderItem = ({ item }: ListRenderItemInfo<OrganizationInvitation>) => (
  <InvitationItem item={item} />
);

const keyExtractor = (item: OrganizationInvitation) => item.id.toString();

const EmptyState = () => (
  <EmptyList
    icon="mail-outline"
    title="No Invitations"
    description="Invitations sent to your organization members will appear here."
  />
);

export const InvitationsModalScreen = () => {
  const { data, isLoading, isFetching, refetch } = useOrganizationInvitations();

  if (isLoading) {
    return (
      <View style={styles.skeletonContainer}>
        <SkeletonItem />
        <SkeletonItem />
        <SkeletonItem />
      </View>
    );
  }

  return (
    <ItemList
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={EmptyState}
      refreshing={isFetching}
      onRefresh={refetch}
    />
  );
};

const styles = StyleSheet.create((theme) => ({
  skeletonContainer: {
    flex: 1,
    padding: 16,
    gap: 10,
    backgroundColor: theme.colors.tertiarySystemBackground,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.systemBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 14,
    gap: 12,
    boxShadow: theme.colors.shadowCard,
  },

  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderCurve: "continuous",
    backgroundColor: theme.colors.tintAlpha08,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  content: {
    flex: 1,
    gap: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  email: {
    flex: 1,
    color: theme.colors.label,
  },

  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  roleTag: {
    backgroundColor: theme.colors.tintAlpha08,
    borderRadius: 6,
    borderCurve: "continuous",
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  roleText: {
    color: theme.colors.tint,
    letterSpacing: 0.2,
  },
  date: {
    color: theme.colors.tertiaryLabel,
  },

  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    letterSpacing: 0.2,
  },

  skeleton: {
    backgroundColor: theme.colors.separator,
  },
  skeletonLine: {
    height: 14,
    borderRadius: 4,
    backgroundColor: theme.colors.separator,
  },
}));
