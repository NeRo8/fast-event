import { useMemo } from "react";

import { FlatList, ListRenderItemInfo, Pressable, View } from "react-native";

import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { Controller, useForm } from "react-hook-form";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet } from "react-native-unistyles";
import * as yup from "yup";

import { Button } from "@components/buttons/Button";
import { SelectableMemberItem } from "@components/items/SelectableMemberItem";
import { Picker } from "@components/pickers/Picker";
import { Text } from "@components/Text";

import { useAddGroupMember } from "@services/api/groups/mutations";
import { useGroupMembers } from "@services/api/groups/queries";
import { RoleEnum } from "@services/api/groups/types";
import { useOrgMembers } from "@services/api/organizations/queries";
import { OrgMember } from "@services/api/organizations/types";

type AddMemberToGroupFormValues = {
  userId: number;
  role: RoleEnum;
};

const schema: yup.ObjectSchema<AddMemberToGroupFormValues> = yup
  .object({
    userId: yup.number().required("User is required"),
    role: yup
      .mixed<RoleEnum>()
      .oneOf(["admin", "member"])
      .required("Role is required"),
  })
  .required();

const defaultValues: Partial<AddMemberToGroupFormValues> = {
  role: "member",
};

const resolver = yupResolver(schema);

export const AddMemberToGroupForm = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { mutateAsync: addGroupMember, isPending } = useAddGroupMember();
  const { data: orgMembers } = useOrgMembers();
  const { data: groupMembers } = useGroupMembers();

  const availableMembers = useMemo(() => {
    if (!orgMembers) return [];
    const groupMemberIds = new Set(
      (groupMembers ?? []).map((member) => member.user.id),
    );
    return orgMembers.filter((member) => !groupMemberIds.has(member.user.id));
  }, [orgMembers, groupMembers]);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { isValid },
  } = useForm<AddMemberToGroupFormValues>({
    defaultValues,
    resolver,
  });

  const selectedUserId = watch("userId");

  const onSubmit = async (data: AddMemberToGroupFormValues) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      await addGroupMember({
        userId: data.userId,
        body: { role: data.role },
      });

      navigation.goBack();
    } catch (error) {
      console.error(error);
    }
  };

  const renderItem = ({ item }: ListRenderItemInfo<OrgMember>) => {
    const isSelected = selectedUserId === item.user.id;
    const handlePress = () => {
      Haptics.selectionAsync();
      setValue("userId", item.user.id, { shouldValidate: true });
    };

    return (
      <Pressable onPress={handlePress}>
        <SelectableMemberItem
          firstName={item.user.first_name}
          lastName={item.user.last_name}
          email={item.user.email}
          joined_at={item.joined_at}
          role={item.role}
          isSelected={isSelected}
        />
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={availableMembers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <Text variant="labelMedium" style={styles.label}>
            Select a member
          </Text>
        }
      />
      <View style={[styles.footer, { paddingBottom: insets.bottom }]}>
        <Controller
          control={control}
          name="role"
          render={({ field: { value, onChange } }) => (
            <Picker
              label="Select a role"
              data={[
                { label: "Member", value: "member" },
                { label: "Admin", value: "admin" },
              ]}
              selectedValue={value}
              onValueChange={onChange}
            />
          )}
        />
        <Button
          disabled={isPending || !isValid}
          isPending={isPending}
          onPress={handleSubmit(onSubmit)}
          title="Add Member"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 24,
    gap: 10,
  },
  label: {
    color: theme.colors.secondaryLabel,
    marginBottom: 4,
  },
  footer: {
    gap: 16,
    padding: 24,
    borderTopWidth: 0.5,
    borderTopColor: theme.colors.separator,
    backgroundColor: theme.colors.systemBackground,
  },
}));
