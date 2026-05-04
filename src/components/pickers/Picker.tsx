import { View } from "react-native";

import * as Haptics from "expo-haptics";
import { StyleSheet } from "react-native-unistyles";

import { Text } from "@components/Text";

import { PickerOption } from "./widgets/PickerOption";

type PickerData = {
  label: string;
  value: string;
};

interface PickerProps {
  label: string;
  data: PickerData[];
  selectedValue: string;
  onValueChange: (value: string) => void;
}

export const Picker = ({
  data,
  label,
  selectedValue,
  onValueChange,
}: PickerProps) => {
  return (
    <View style={styles.wrapper}>
      <Text variant="labelMedium">{label}</Text>
      <View style={styles.container}>
        {data.map((item) => {
          const isSelected = selectedValue === item.value;

          const handlePress = () => {
            Haptics.selectionAsync();
            onValueChange(item.value);
          };

          return (
            <PickerOption
              key={item.value}
              label={item.label}
              value={item.value}
              isSelected={isSelected}
              onPress={handlePress}
            />
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  wrapper: {
    gap: 6,
  },
  container: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: theme.colors.separator,
    borderRadius: 20,
    height: 40,
    backgroundColor: theme.colors.secondarySystemBackground,
  },
}));
