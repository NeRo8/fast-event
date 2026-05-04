import { useState } from "react";

import { ActivityIndicator, Animated, Pressable, View } from "react-native";

import { MaterialTopTabBarProps } from "@react-navigation/material-top-tabs";
import * as Haptics from "expo-haptics";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "@components/Text";

import { useGroup } from "@services/api/groups/queries";

const GroupHeader = () => {
  const { theme } = useUnistyles();
  const { data: group, isLoading, isFetching } = useGroup();

  if (isLoading || isFetching) {
    return (
      <View style={styles.header}>
        <ActivityIndicator color={theme.colors.tint} />
      </View>
    );
  }

  return (
    <View style={styles.header}>
      <View style={styles.headerContent}>
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>
            {group?.name?.[0]?.toUpperCase() ?? "G"}
          </Text>
        </View>
        <View style={styles.headerText}>
          <Text style={styles.groupName} numberOfLines={1}>
            {group?.name ?? "Group"}
          </Text>
          {!!group?.description && (
            <Text style={styles.groupDescription} numberOfLines={1}>
              {group.description}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
};

export const GroupTabBar = ({
  state,
  descriptors,
  navigation,
  position,
}: MaterialTopTabBarProps) => {
  const [containerWidth, setContainerWidth] = useState(0);
  const { theme } = useUnistyles();

  const tabWidth =
    state.routes.length > 0 ? containerWidth / state.routes.length : 0;

  const inputRange = state.routes.map((_, i) => i);
  const translateX = position.interpolate({
    inputRange,
    outputRange: inputRange.map((i) => i * tabWidth),
  });

  return (
    <View style={styles.container}>
      <GroupHeader />

      <View style={styles.tabBarWrapper}>
        <View
          style={styles.tabBar}
          onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
        >
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === index;

            const tabBarLabel = options.tabBarLabel;
            const label =
              typeof tabBarLabel === "function"
                ? tabBarLabel({
                    focused: isFocused,
                    color: isFocused
                      ? theme.colors.tint
                      : theme.colors.tertiaryLabel,
                    children: route.name,
                  })
                : (tabBarLabel ?? options.title ?? route.name);

            const labelOpacity = position.interpolate({
              inputRange,
              outputRange: inputRange.map((i) => (i === index ? 1 : 0.45)),
            });

            const onPress = () => {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });
              if (!isFocused && !event.defaultPrevented) {
                Haptics.selectionAsync();
                navigation.navigate(route.name, route.params);
              }
            };

            const onLongPress = () => {
              navigation.emit({ type: "tabLongPress", target: route.key });
            };

            const tabLabelStyle = isFocused
              ? styles.tabLabelFocused
              : styles.tabLabelDefault;

            return (
              <Pressable
                key={route.key}
                accessible
                accessibilityRole="tab"
                accessibilityLabel={options.tabBarAccessibilityLabel}
                accessibilityState={{ selected: isFocused }}
                testID={options.tabBarButtonTestID}
                onPress={onPress}
                onLongPress={onLongPress}
                style={styles.tabItem}
              >
                {typeof label === "string" ? (
                  <Animated.Text
                    style={[tabLabelStyle, { opacity: labelOpacity }]}
                  >
                    {label}
                  </Animated.Text>
                ) : (
                  label
                )}
              </Pressable>
            );
          })}

          {tabWidth > 0 && (
            <Animated.View
              pointerEvents="none"
              style={[
                styles.indicator,
                { width: tabWidth, transform: [{ translateX }] },
              ]}
            />
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  container: {
    backgroundColor: theme.colors.tint,
  },

  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.onTintAlpha20,
    borderWidth: 2,
    borderColor: theme.colors.onTintAlpha40,
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.onTint,
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  groupName: {
    fontSize: 17,
    fontWeight: "700",
    color: theme.colors.onTint,
  },
  groupDescription: {
    fontSize: 13,
    color: theme.colors.onTintAlpha70,
  },

  tabBarWrapper: {
    backgroundColor: theme.colors.systemBackground,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: "hidden",
  },
  tabBar: {
    flexDirection: "row",
    position: "relative",
  },
  tabItem: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
  },
  tabLabelDefault: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.tertiaryLabel,
  },
  tabLabelFocused: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.tint,
  },
  indicator: {
    position: "absolute",
    bottom: 0,
    left: 0,
    height: 2,
    borderRadius: 2,
    backgroundColor: theme.colors.tint,
  },
}));
