import { PlatformPressable } from "@react-navigation/elements";
import { MaterialTopTabBarProps } from "@react-navigation/material-top-tabs";
import { useLinkBuilder, useTheme } from "@react-navigation/native";
import { Animated, View } from "react-native";

export const GroupTabBar = ({
  state,
  descriptors,
  navigation,
  position,
}: MaterialTopTabBarProps) => {
  const { colors } = useTheme();
  const { buildHref } = useLinkBuilder();

  return (
    <View style={{ backgroundColor: "white" }}>
      <View style={{ flexDirection: "row" }}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];

          const isFocused = state.index === index;

          const tabBarLabel = options.tabBarLabel;
          const label =
            typeof tabBarLabel === "function"
              ? tabBarLabel({
                  focused: isFocused,
                  color: colors.text,
                  children: route.name,
                })
              : (tabBarLabel ?? options.title ?? route.name);

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: "tabLongPress",
              target: route.key,
            });
          };

          const inputRange = state.routes.map((_, i) => i);
          const opacity = position.interpolate({
            inputRange,
            outputRange: inputRange.map((i) => (i === index ? 1 : 0.5)),
          });

          return (
            <PlatformPressable
              key={route.key}
              href={buildHref(route.name, route.params)}
              aria-label={options.tabBarAccessibilityLabel}
              aria-selected={isFocused}
              testID={options.tabBarButtonTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={{ flex: 1, padding: 16, alignItems: "center" }}
            >
              {typeof label === "string" ? (
                <Animated.Text style={{ opacity, color: colors.text }}>
                  {label}
                </Animated.Text>
              ) : (
                label
              )}
            </PlatformPressable>
          );
        })}
      </View>
    </View>
  );
};
