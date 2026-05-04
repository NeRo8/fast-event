import { useMemo, useState } from "react";

import {
  Dimensions,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import * as Haptics from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PickerTrigger } from "@components/fields/PickerTrigger";
import { DropdownPickerOption } from "@components/pickers/widgets/DropdownPickerOption";

import { colors } from "@constants/colors";

export type DropdownOption<T extends string | number> = {
  label: string;
  value: T;
};

export type DropdownPickerProps<T extends string | number> = {
  label: string;
  placeholder?: string;
  data: DropdownOption<T>[];
  value?: T | null;
  onChange: (value: T) => void;
  error?: string | null;
};

const MAX_SHEET_HEIGHT = Dimensions.get("window").height * 0.52;
const MIN_SHEET_HEIGHT = Dimensions.get("window").height * 0.3;

export function DropdownPicker<T extends string | number>({
  label,
  placeholder = "Select",
  data,
  value,
  onChange,
  error,
}: DropdownPickerProps<T>) {
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);

  const selectedValue = useMemo(
    () => data.find((item) => item.value === value)?.label,
    [data, value],
  );

  const openSheet = async () => {
    if (data.length === 0) {
      return;
    }
    await Haptics.selectionAsync();
    setOpen(true);
  };

  const closeSheet = () => setOpen(false);

  const handleSelect = async (next: T) => {
    await Haptics.selectionAsync();
    onChange(next);
    closeSheet();
  };

  return (
    <>
      <PickerTrigger
        disabled={data.length === 0}
        label={label}
        placeholder={placeholder}
        value={selectedValue}
        onPress={openSheet}
        error={error}
      />

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={closeSheet}
      >
        <View style={styles.modalRoot}>
          <Pressable
            accessibilityRole="button"
            style={styles.backdrop}
            onPress={closeSheet}
          />
          <View
            style={[
              styles.sheet,
              {
                paddingBottom: Math.max(insets.bottom, 16),
              },
            ]}
          >
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>{label}</Text>
            <ScrollView
              keyboardShouldPersistTaps="handled"
              bounces={false}
              style={styles.sheetList}
            >
              {data.map((item) => {
                const isSelected = item.value === value;
                const handlePress = () => handleSelect(item.value);
                return (
                  <DropdownPickerOption
                    key={String(item.value)}
                    label={item.label}
                    isSelected={isSelected}
                    onPress={handlePress}
                  />
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(17, 24, 39, 0.45)",
  },
  sheet: {
    maxHeight: MAX_SHEET_HEIGHT,
    minHeight: MIN_SHEET_HEIGHT,
    backgroundColor: colors.systemBackground,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderCurve: "continuous",
    paddingHorizontal: 8,
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: colors.separator,
  },
  sheetHandle: {
    alignSelf: "center",
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.tertiarySystemFill,
    marginBottom: 12,
  },
  sheetTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.secondaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    paddingHorizontal: 8,
    marginBottom: 4,
  },
  sheetList: {
    flexGrow: 0,
  },
});
