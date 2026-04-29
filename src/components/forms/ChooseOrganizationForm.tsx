import { useCallback } from "react";

import {
  FlatList,
  ListRenderItemInfo,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { yupResolver } from "@hookform/resolvers/yup";
import { Checkbox } from "expo-checkbox";
import * as Haptics from "expo-haptics";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as yup from "yup";

import { Button } from "@components/buttons/Button";
import { OrganizationItem } from "@components/items/OrganizationItem";

import { useOrganizations } from "@services/api/organizations/queries";
import { Organization } from "@services/api/organizations/types";

import { colors } from "@constants/colors";

interface ChooseOrganizationFormProps {
  onSuccess: (data: ChooseOrganizationFormValues) => void;
}

const keyExtractor = (item: Organization) => item.id.toString();

export const ChooseOrganizationForm = ({
  onSuccess,
}: ChooseOrganizationFormProps) => {
  const insets = useSafeAreaInsets();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { isValid },
  } = useForm<ChooseOrganizationFormValues>({
    defaultValues,
    resolver,
  });

  const { data: organizations } = useOrganizations();

  const selectedOrganizationId = useWatch({ control, name: "organizationId" });

  const onSubmit = useCallback(
    (data: ChooseOrganizationFormValues) => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      try {
        onSuccess(data);
      } catch (error) {
        console.error(error);
      }
    },
    [onSuccess],
  );

  const renderItem = ({ item }: ListRenderItemInfo<Organization>) => {
    const isSelected = selectedOrganizationId === item.id;

    const handlePress = () => {
      Haptics.selectionAsync();
      setValue("organizationId", item.id, { shouldValidate: true });
    };

    return (
      <OrganizationItem
        {...item}
        isSelected={isSelected}
        onPress={handlePress}
      />
    );
  };
  return (
    <>
      <FlatList
        data={organizations}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        style={styles.list}
        contentContainerStyle={styles.listContent}
      />
      <View style={[styles.footer, { paddingBottom: insets.bottom }]}>
        <Controller
          control={control}
          name="rememberOrganizationId"
          render={({ field: { value, onChange } }) => {
            const handlePress = () => {
              Haptics.selectionAsync();
              onChange(!value);
            };
            return (
              <Pressable onPress={handlePress} style={styles.rememberRow}>
                <Checkbox
                  value={value}
                  onValueChange={onChange}
                  color={value ? colors.tint : undefined}
                />
                <Text style={styles.rememberLabel}>
                  Remember and skip this step next time
                </Text>
              </Pressable>
            );
          }}
        />

        <Button
          disabled={!isValid}
          title="Continue"
          onPress={handleSubmit(onSubmit)}
        />
      </View>
    </>
  );
};

export type ChooseOrganizationFormValues = {
  organizationId: number | null;
  rememberOrganizationId: boolean;
};

const defaultValues: ChooseOrganizationFormValues = {
  organizationId: null,
  rememberOrganizationId: false,
};

const schema: yup.ObjectSchema<ChooseOrganizationFormValues> = yup
  .object()
  .shape({
    organizationId: yup
      .number()
      .nullable()
      .required("Organization is required"),
    rememberOrganizationId: yup
      .boolean()
      .required("Remember organization is required"),
  })
  .required();

const resolver = yupResolver(schema);

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: colors.tertiarySystemBackground,
  },
  listContent: {
    flexGrow: 1,
    padding: 16,
    gap: 10,
  },
  footer: {
    padding: 16,
    gap: 12,
    borderTopWidth: 0.5,
    borderTopColor: colors.separator,
    backgroundColor: colors.systemBackground,
  },
  rememberRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  rememberLabel: {
    fontSize: 15,
    color: colors.secondaryLabel,
    flex: 1,
  },
  continueButton: {
    height: 52,
    backgroundColor: colors.tint,
    borderRadius: 14,
    borderCurve: "continuous",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  continueButtonDisabled: {
    backgroundColor: colors.tertiarySystemFill,
  },
  continueButtonPressed: {
    opacity: 0.75,
  },
  continueText: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.onTint,
  },
  continueTextDisabled: {
    color: colors.tertiaryLabel,
  },
});
