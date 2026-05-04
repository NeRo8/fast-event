import { View } from "react-native";

import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet } from "react-native-unistyles";
import * as yup from "yup";

import { Button } from "@components/buttons/Button";
import { Input } from "@components/fields/Input";
import { GroupPickerField } from "@components/forms/widgets/GroupPickerField";

import { useCreateEvent } from "@services/api/groups/mutations";

type CreateEventFormValues = {
  title: string;
  description?: string;
  groupId?: number;
};

const schema: yup.ObjectSchema<CreateEventFormValues> = yup
  .object({
    title: yup.string().required("Title is required"),
    description: yup.string(),
    groupId: yup.number().optional(),
  })
  .required();

const defaultValues: CreateEventFormValues = {
  title: "",
};

const resolver = yupResolver(schema);

interface CreateEventFormProps {
  showGroupSelector?: boolean;
}

export const CreateEventForm = ({
  showGroupSelector,
}: CreateEventFormProps) => {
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
        body: {
          title: data.title,
          description: data.description,
        },
        groupId: showGroupSelector ? data.groupId : undefined,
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
              label="Title"
              placeholder="Title"
              icon="create-outline"
              value={value}
              onChangeText={onChange}
              error={error?.message}
            />
          )}
        />

        {!!showGroupSelector && (
          <Controller
            control={control}
            name="groupId"
            render={({ field: { value, onChange }, fieldState: { error } }) => (
              <GroupPickerField
                value={value}
                onChange={onChange}
                error={error?.message}
              />
            )}
          />
        )}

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
