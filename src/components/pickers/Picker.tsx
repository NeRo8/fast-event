import { colors } from "@/src/constants/colors";
import { Pressable, StyleSheet, Text, View } from "react-native";

import * as Haptics from "expo-haptics";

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
              <Text
                style={[styles.option, isSelected && styles.optionSelected]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.secondaryLabel,
  },
  container: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: colors.separator,
    borderRadius: 20,
    height: 40,
    backgroundColor: colors.secondarySystemBackground,
  },
  optionWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  optionWrapperSelected: {
    borderColor: colors.tint,
    backgroundColor: colors.tint,
  },
  option: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.label,
  },
  optionSelected: {
    color: colors.onTint,
  },
});
