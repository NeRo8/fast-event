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

import { useInviteGroupMember } from "@services/api/groups/mutations";
import { useAvailableGroupMembers } from "@services/api/groups/queries";
import { GroupMembershipRoleEnum } from "@services/api/groups/types";
import { OrgMember } from "@services/api/organizations/types";

type AddMemberToGroupFormValues = {
  userId: number;
  role: GroupMembershipRoleEnum;
};

const schema: yup.ObjectSchema<AddMemberToGroupFormValues> = yup
  .object({
    userId: yup.number().required("User is required"),
    role: yup
      .mixed<GroupMembershipRoleEnum>()
      .oneOf(["manager", "worker"])
      .required("Role is required"),
  })
  .required();

const defaultValues: Partial<AddMemberToGroupFormValues> = {
  role: "worker",
};

const resolver = yupResolver(schema);

export const AddMemberToGroupForm = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { mutateAsync: inviteGroupMember, isPending } = useInviteGroupMember();
  const { data: availableGroupMembers } = useAvailableGroupMembers();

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
      await inviteGroupMember({
        user_id: data.userId,
        role: data.role,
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
          username={item.user.username}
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
        data={availableGroupMembers}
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
                { label: "Worker", value: "worker" },
                { label: "Manager", value: "manager" },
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
