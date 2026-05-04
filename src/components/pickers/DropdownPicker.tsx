import { useMemo, useState } from "react";

import { Dimensions, Modal, Pressable, ScrollView, View } from "react-native";

import * as Haptics from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet } from "react-native-unistyles";

import { PickerTrigger } from "@components/fields/PickerTrigger";
import { DropdownPickerOption } from "@components/items/DropdownPickerOption";
import { Text } from "@components/Text";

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
    Haptics.selectionAsync();
    setOpen(true);
  };

  const closeSheet = () => setOpen(false);

  const handleSelect = async (next: T) => {
    Haptics.selectionAsync();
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
              { paddingBottom: Math.max(insets.bottom, 16) },
            ]}
          >
            <View style={styles.sheetHandle} />
            <Text variant="labelSmall" style={styles.sheetTitle}>
              {label}
            </Text>
            <ScrollView
              keyboardShouldPersistTaps="handled"
              bounces={false}
              style={styles.sheetList}
              contentContainerStyle={styles.sheetListContent}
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

const styles = StyleSheet.create((theme) => ({
  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.backdropOverlay,
  },
  sheet: {
    maxHeight: MAX_SHEET_HEIGHT,
    minHeight: MIN_SHEET_HEIGHT,
    backgroundColor: theme.colors.systemBackground,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderCurve: "continuous",
    paddingHorizontal: 8,
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.separator,
  },
  sheetHandle: {
    alignSelf: "center",
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.tertiarySystemFill,
    marginBottom: 12,
  },
  sheetTitle: {
    color: theme.colors.secondaryLabel,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    paddingHorizontal: 8,
    marginBottom: 4,
  },
  sheetList: {
    flexGrow: 0,
  },
  sheetListContent: {
    paddingVertical: 16,
    gap: 4,
  },
}));
