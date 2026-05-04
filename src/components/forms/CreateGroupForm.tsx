import { View } from "react-native";

import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet } from "react-native-unistyles";
import * as yup from "yup";

import { Button } from "@components/buttons/Button";
import { Input } from "@components/fields/Input";

import { useCreateGroup } from "@services/api/groups/mutations";

type CreateGroupFormValues = {
  name: string;
  description?: string;
};

const schema: yup.ObjectSchema<CreateGroupFormValues> = yup
  .object({
    name: yup.string().required("Name is required"),
    description: yup.string(),
  })
  .required();

const defaultValues: CreateGroupFormValues = {
  name: "",
};

const resolver = yupResolver(schema);

export const CreateGroupForm = () => {
  const navigation = useNavigation();
  const { mutateAsync: createGroup, isPending } = useCreateGroup();
  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<CreateGroupFormValues>({
    defaultValues,
    resolver,
  });

  const onSubmit = async (data: CreateGroupFormValues) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      await createGroup({
        name: data.name,
        description: data.description,
      });

      navigation.goBack();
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
