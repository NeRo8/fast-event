import { Pressable, View } from "react-native";

import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { StyleSheet } from "react-native-unistyles";

import { SkeletonPulse } from "@components/SkeletonPulse";
import { Text } from "@components/Text";

import { GlobalNativeStackNavigationProp } from "@navigations/types";

import { Event } from "@services/api/events/types";

import { formatDate } from "@utils/format";

const STATUS_CONFIG = {
  open: { label: "Open" },
  closed: { label: "Closed" },
};

export const EventItem = ({
  id,
  title,
  description,
  status,
  created_at,
}: Event) => {
  const navigation = useNavigation<GlobalNativeStackNavigationProp<"Event">>();

  const statusConfig = STATUS_CONFIG[status];

  styles.useVariants({
    status,
    pressed: false,
  });

  const handlePress = () => {
    Haptics.selectionAsync();
    navigation.navigate("Event", { eventId: id });
  };

  return (
    <Pressable onPress={handlePress}>
      {({ pressed }) => {
        styles.useVariants({
          status,
          pressed,
        });

        return (
          <View style={styles.card}>
            <View style={styles.headerRow}>
              <Text
                variant="subHeaderSmall"
                style={styles.title}
                numberOfLines={1}
              >
                {title}
              </Text>
              <View style={styles.badge}>
                <Text variant="labelSmall" style={styles.badgeText}>
                  {statusConfig.label}
                </Text>
              </View>
            </View>

            {!!description && (
              <Text
                variant="description"
                style={styles.description}
                numberOfLines={2}
              >
                {description}
              </Text>
            )}

            <View style={styles.metaRow}>
              <Text variant="labelSmall" style={styles.metaText}>
                Created {formatDate(created_at)}
              </Text>
            </View>
          </View>
        );
      }}
    </Pressable>
  );
};

export const EventItemSkeleton = ({ delayMs = 0 }: { delayMs?: number }) => (
  <SkeletonPulse delayMs={delayMs}>
    <View style={skeletonStyles.card}>
      <View style={skeletonStyles.headerRow}>
        <View style={[skeletonStyles.line, { width: "60%" }]} />
        <View style={skeletonStyles.badge} />
      </View>
      <View style={[skeletonStyles.line, { width: "85%" }]} />
      <View style={[skeletonStyles.line, { width: "55%" }]} />
      <View style={skeletonStyles.metaRow}>
        <View style={[skeletonStyles.line, { width: 140 }]} />
      </View>
    </View>
  </SkeletonPulse>
);

const skeletonStyles = StyleSheet.create((theme) => ({
  card: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 16,
    gap: 10,
    boxShadow: theme.colors.shadowCard,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  line: {
    height: 14,
    borderRadius: 4,
    backgroundColor: theme.colors.separator,
  },
  badge: {
    width: 58,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.separator,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
}));

const styles = StyleSheet.create((theme) => ({
  card: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 14,
    borderCurve: "continuous",
    padding: 16,
    gap: 8,
    boxShadow: theme.colors.shadowCard,
    variants: {
      pressed: {
        true: {
          opacity: 0.75,
        },
      },
    },
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    variants: {
      status: {
        open: {
          backgroundColor: theme.colors.successMutedBg,
        },
        closed: {
          backgroundColor: theme.colors.tertiarySystemFill,
        },
      },
    },
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    variants: {
      status: {
        open: {
          color: theme.colors.success,
        },
        closed: {
          color: theme.colors.secondaryLabel,
        },
      },
    },
  },
  description: {
    color: theme.colors.secondaryLabel,
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 4,
  },
  metaText: {
    color: theme.colors.tertiaryLabel,
  },
}));
