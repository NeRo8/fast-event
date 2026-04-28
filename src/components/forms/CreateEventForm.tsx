import { StyleSheet, View } from "react-native";

import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { Controller, useForm } from "react-hook-form";
import * as yup from "yup";

import { Button } from "@components/buttons/Button";
import { Input } from "@components/inputs/Input";

import { useCreateEvent } from "@services/api/groups/mutations";

type CreateEventFormValues = {
  title: string;
  description?: string;
};

const schema: yup.ObjectSchema<CreateEventFormValues> = yup
  .object({
    title: yup.string().required("Title is required"),
    description: yup.string(),
  })
  .required();

const defaultValues: CreateEventFormValues = {
  title: "",
};

const resolver = yupResolver(schema);

export const CreateEventForm = () => {
  const { mutateAsync: createEvent, isPending } = useCreateEvent();
  const navigation = useNavigation();

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<CreateEventFormValues>({
    defaultValues,
    resolver,
  });

  const onSubmit = async (data: CreateEventFormValues) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      await createEvent({
        title: data.title,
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
          name="title"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <Input
              label="Event Title"
              placeholder="Event Title"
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
        title="Create Event"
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
