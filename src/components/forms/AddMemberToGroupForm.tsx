import { Button } from "@/src/components/buttons/Button";
import { Picker } from "@/src/components/pickers/Picker";
import { colors } from "@/src/constants/colors";
import { useInviteGroupMember } from "@/src/services/api/groups/mutations";
import { useAvailableGroupMembers } from "@/src/services/api/groups/queries";
import { GroupMembershipRoleEnum } from "@/src/services/api/groups/types";
import { OrgMember } from "@/src/services/api/organizations/types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { Controller, useForm } from "react-hook-form";
import {
  FlatList,
  ListRenderItemInfo,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as yup from "yup";
import { SelectableMemberItem } from "../items/SelectableMemberItem";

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
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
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
          user={item.user}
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
        ListHeaderComponent={<Text style={styles.label}>Select a member</Text>}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 24,
    gap: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.secondaryLabel,
    marginBottom: 4,
  },
  footer: {
    gap: 16,
    padding: 24,
    borderTopWidth: 0.5,
    borderTopColor: colors.separator,
    backgroundColor: colors.systemBackground,
  },
});
