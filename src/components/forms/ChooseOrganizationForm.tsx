import { useCallback } from "react";

import { FlatList, ListRenderItemInfo, Pressable, View } from "react-native";

import { yupResolver } from "@hookform/resolvers/yup";
import { Checkbox } from "expo-checkbox";
import * as Haptics from "expo-haptics";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import * as yup from "yup";

import { Button } from "@components/buttons/Button";
import { EmptyList } from "@components/EmptyList";
import {
  OrganizationItem,
  OrganizationItemSkeleton,
} from "@components/items/OrganizationItem";
import { SkeletonList } from "@components/SkeletonList";
import { SKELETON_STAGGER_MS } from "@components/SkeletonPulse";
import { Text } from "@components/Text";

import { useOrganizations } from "@services/api/organizations/queries";
import { Organization } from "@services/api/organizations/types";

interface ChooseOrganizationFormProps {
  onSuccess: (data: ChooseOrganizationFormValues) => void;
}

const keyExtractor = (item: Organization) => item.id.toString();

const EmptyState = () => (
  <EmptyList
    icon="people-outline"
    title="No Organizations"
    description="Organizations for this organization will appear here once they are created."
  />
);

export const ChooseOrganizationForm = ({
  onSuccess,
}: ChooseOrganizationFormProps) => {
  const insets = useSafeAreaInsets();
  const { theme } = useUnistyles();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { isValid },
  } = useForm<ChooseOrganizationFormValues>({
    defaultValues,
    resolver,
  });

  const { data: organizations, isLoading, refetch } = useOrganizations();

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
      {isLoading ? (
        <SkeletonList
          count={4}
          renderItem={(i) => (
            <OrganizationItemSkeleton delayMs={i * SKELETON_STAGGER_MS} />
          )}
        />
      ) : (
        <FlatList
          data={organizations}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={EmptyState}
          refreshing={isLoading}
          onRefresh={refetch}
        />
      )}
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
                  color={value ? theme.colors.tint : undefined}
                />
                <Text variant="body" style={styles.rememberLabel}>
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

const styles = StyleSheet.create((theme) => ({
  list: {
    flex: 1,
    backgroundColor: theme.colors.tertiarySystemBackground,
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
    borderTopColor: theme.colors.separator,
    backgroundColor: theme.colors.systemBackground,
  },
  rememberRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  rememberLabel: {
    color: theme.colors.secondaryLabel,
    flex: 1,
  },
}));
