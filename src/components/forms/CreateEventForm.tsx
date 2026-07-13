import { useMemo, useState } from "react";

import { View } from "react-native";

import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigation } from "@react-navigation/native";
import { addHours } from "date-fns";
import * as Haptics from "expo-haptics";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet } from "react-native-unistyles";
import * as yup from "yup";

import { Button } from "@components/buttons/Button";
import { Input } from "@components/fields/Input";
import { GroupPickerField } from "@components/forms/widgets/GroupPickerField";
import { ResponseOptionsField } from "@components/forms/widgets/ResponseOptionsField";
import { DropdownPicker } from "@components/pickers/DropdownPicker";

import { useEventTemplates } from "@services/api/event-templates/queries";
import { useCreateEvent } from "@services/api/groups/mutations";

type CreateEventFormValues = {
  title: string;
  description?: string;
  groupId?: number;
  responseOptionIds: number[];
  expiresInHours: number;
};

const schema: yup.ObjectSchema<CreateEventFormValues> = yup
  .object({
    title: yup.string().required("Title is required"),
    description: yup.string(),
    groupId: yup.number().optional(),
    responseOptionIds: yup.array().of(yup.number().required()).required(),
    expiresInHours: yup.number().required(),
  })
  .required();

// 0 means the event never expires
const EXPIRATION_OPTIONS = [
  { label: "No expiration", value: 0 },
  { label: "In 1 hour", value: 1 },
  { label: "In 3 hours", value: 3 },
  { label: "In 6 hours", value: 6 },
  { label: "In 1 day", value: 24 },
  { label: "In 1 week", value: 24 * 7 },
];

const defaultValues: CreateEventFormValues = {
  title: "",
  responseOptionIds: [],
  expiresInHours: 0,
};

const resolver = yupResolver(schema);

interface CreateEventFormProps {
  showGroupSelector?: boolean;
}

export const CreateEventForm = ({
  showGroupSelector,
}: CreateEventFormProps) => {
  const { mutateAsync: createEvent, isPending } = useCreateEvent();
  const { data: templates = [] } = useEventTemplates();
  const navigation = useNavigation();
  const [templateId, setTemplateId] = useState<number | null>(null);

  const templateOptions = useMemo(
    () =>
      templates.map((template) => ({
        label: template.title,
        value: template.id,
      })),
    [templates],
  );

  const {
    control,
    handleSubmit,
    setValue,
    formState: { isValid },
  } = useForm<CreateEventFormValues>({
    defaultValues,
    resolver,
  });

  const handleTemplateChange = (nextTemplateId: number) => {
    setTemplateId(nextTemplateId);

    const template = templates.find((t) => t.id === nextTemplateId);
    if (!template) return;

    setValue("title", template.title, { shouldValidate: true });
    setValue("description", template.description ?? "");
    setValue(
      "responseOptionIds",
      template.response_options.map((option) => option.id),
    );
  };

  const onSubmit = async (data: CreateEventFormValues) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      await createEvent({
        body: {
          title: data.title,
          description: data.description,
          response_option_ids: data.responseOptionIds,
          expires_at:
            data.expiresInHours > 0
              ? addHours(new Date(), data.expiresInHours).toISOString()
              : null,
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
        {templateOptions.length > 0 && (
          <DropdownPicker
            label="Template"
            placeholder="Start from a template (optional)"
            data={templateOptions}
            value={templateId}
            onChange={handleTemplateChange}
          />
        )}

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

        <Controller
          control={control}
          name="expiresInHours"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <DropdownPicker
              label="Expiration"
              placeholder="No expiration"
              data={EXPIRATION_OPTIONS}
              value={value}
              onChange={onChange}
              error={error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="responseOptionIds"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <ResponseOptionsField
              value={value}
              onChange={onChange}
              error={error?.message}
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
