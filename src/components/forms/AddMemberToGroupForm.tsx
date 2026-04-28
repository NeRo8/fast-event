import { Button } from "@/src/components/buttons/Button";
import { Picker } from "@/src/components/pickers/Picker";
import { colors } from "@/src/constants/colors";
import { useInviteGroupMember } from "@/src/services/api/groups/mutations";
import { GroupMembershipRoleEnum } from "@/src/services/api/groups/types";
import { useOrgMembers } from "@/src/services/api/organizations/queries";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Haptics from "expo-haptics";
import { Controller, useForm } from "react-hook-form";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as yup from "yup";
import { MemberItem } from "../items/MemberItem";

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
  const insets = useSafeAreaInsets();
  const { mutateAsync: inviteGroupMember, isPending } = useInviteGroupMember();
  const { data: organizationMembers } = useOrgMembers();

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
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={[styles.formWrapper, { paddingBottom: insets.bottom }]}>
      <View style={styles.contentWrapper}>
        <Controller
          control={control}
          name="userId"
          render={() => (
            <View style={styles.memberListWrapper}>
              <Text style={styles.label}>Select a member</Text>
              <FlatList
                data={organizationMembers}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => {
                  const isSelected = selectedUserId === item.user.id;
                  const handlePress = () => {
                    Haptics.selectionAsync();
                    setValue("userId", item.user.id, {
                      shouldValidate: true,
                    });
                  };

                  return (
                    <Pressable onPress={handlePress}>
                      <MemberItem
                        user={item.user}
                        joined_at={item.joined_at}
                        role={item.role}
                        phoneNumber={item.user.phone_number}
                      />
                    </Pressable>
                  );
                }}
              />
            </View>
          )}
        />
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
      </View>
      <Button
        disabled={isPending || !isValid}
        isPending={isPending}
        onPress={handleSubmit(onSubmit)}
        title="Add Member"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  formWrapper: {
    flex: 1,
    gap: 24,
  },
  contentWrapper: {
    flex: 1,
    gap: 16,
  },
  memberItem: {
    padding: 12,
    borderRadius: 8,
  },
  memberItemSelected: {
    backgroundColor: "rgba(0,0,0,0.08)",
  },
  memberName: {
    fontSize: 15,
  },
  memberListWrapper: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.secondaryLabel,
  },
});
