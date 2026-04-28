import { Button } from "@/src/components/buttons/Button";
import { useCreateGroup } from "@/src/services/api/groups/mutations";
import { useSelectedOrganizationIdSelector } from "@/src/store/AppStore";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Haptics from "expo-haptics";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import * as yup from "yup";
import { Input } from "../inputs/Input";

export const CreateGroupForm = () => {
  const organizationId = useSelectedOrganizationIdSelector();

  const { mutateAsync: createGroup, isPending } = useCreateGroup();
  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm({
    defaultValues,
    resolver,
  });

  const onSubmit = async (data: CreateGroupFormValues) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      if (!organizationId) {
        throw new Error("Organization ID is required");
      }

      await createGroup({
        name: data.name,
        description: data.description,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.formWrapper}>
      <View style={styles.contentWrapper}>
        <Controller
          control={control}
          name="name"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <Input
              label="Group Name"
              placeholder="Group Name"
              icon="text-outline"
              value={value}
              onChangeText={onChange}
              error={error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="description"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <Input
              label="Description"
              placeholder="Description"
              icon="text-outline"
              value={value}
              onChangeText={onChange}
              error={error?.message}
              multiline
              numberOfLines={4}
              textAlignVertical="center"
              style={styles.descriptionInput}
            />
          )}
        />
      </View>
      <Button
        disabled={isPending || !isValid}
        isPending={isPending}
        onPress={handleSubmit(onSubmit)}
        title="Create Group"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  formWrapper: {
    gap: 24,
  },
  contentWrapper: {
    gap: 16,
  },
  descriptionInput: {
    height: 100,
    textAlignVertical: "top",
    textAlign: "left",
  },
});

type CreateGroupFormValues = {
  name: string;
  description?: string;
};

const defaultValues: CreateGroupFormValues = {
  name: "",
  description: undefined,
};

const schema: yup.ObjectSchema<CreateGroupFormValues> = yup
  .object()
  .shape({
    name: yup.string().required("Name is required"),
    description: yup.string().optional(),
  })
  .required();

const resolver = yupResolver(schema);
