import { Pressable, View } from "react-native";


import * as Haptics from "expo-haptics";
import { StyleSheet } from "react-native-unistyles";

import { Text } from "@components/Text";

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
      <Text style={styles.label}>{label}</Text>
      <View style={styles.container}>
        {data.map((item) => {
          const isSelected = selectedValue === item.value;
          const optionTextStyle = isSelected
            ? styles.optionSelected
            : styles.option;

          const handlePress = () => {
            Haptics.selectionAsync();
            onValueChange(item.value);
          };

          return (
            <Pressable
              key={item.value}
              onPress={handlePress}
              style={[
                styles.optionWrapper,
                isSelected && styles.optionWrapperSelected,
              ]}
            >
              <Text style={optionTextStyle}>
                {item.label}
              </Text>
            </Pressable>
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
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.colors.secondaryLabel,
  },
  container: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: theme.colors.separator,
    borderRadius: 20,
    height: 40,
    backgroundColor: theme.colors.secondarySystemBackground,
  },
  optionWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  optionWrapperSelected: {
    borderColor: theme.colors.tint,
    backgroundColor: theme.colors.tint,
  },
  option: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.colors.label,
  },
  optionSelected: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.colors.onTint,
  },
}));
