import { View } from "react-native";

import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet } from "react-native-unistyles";
import * as yup from "yup";

import { Button } from "@components/buttons/Button";
import { Input } from "@components/fields/Input";
import { DropdownPicker, DropdownOption } from "@components/pickers/DropdownPicker";

import { useCreateInvitation } from "@services/api/organizations/mutations";
import { CreateInvitationInput } from "@services/api/organizations/types";

import { ROLE_CONFIG } from "@constants/role";

type FormValues = {
  email: string;
  role?: CreateInvitationInput["role"];
};

const schema: yup.ObjectSchema<FormValues> = yup
  .object({
    email: yup.string().email("Enter a valid email").required("Email is required"),
    role: yup
      .mixed<NonNullable<CreateInvitationInput["role"]>>()
      .oneOf(["org_admin", "manager", "worker"]),
  })
  .required();

const defaultValues: FormValues = {
  email: "",
  role: undefined,
};

const resolver = yupResolver(schema);

const ROLE_OPTIONS: DropdownOption<NonNullable<CreateInvitationInput["role"]>>[] = [
  { value: "org_admin", label: ROLE_CONFIG.org_admin.label },
  { value: "manager", label: ROLE_CONFIG.manager.label },
  { value: "worker", label: ROLE_CONFIG.worker.label },
];

export const CreateInvitationForm = () => {
  const navigation = useNavigation();
  const { mutateAsync: createInvitation, isPending } = useCreateInvitation();
  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<FormValues>({
    defaultValues,
    resolver,
    mode: "onChange",
  });

  const onSubmit = async (data: FormValues) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      await createInvitation({ email: data.email, role: data.role });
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
          name="email"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <Input
              label="Email"
              placeholder="member@example.com"
              icon="mail-outline"
              value={value}
              onChangeText={onChange}
              error={error?.message}
              keyboardType="email-address"
              autoComplete="email"
            />
          )}
        />
        <Controller
          control={control}
          name="role"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <DropdownPicker
              label="Role"
              placeholder="Select a role"
              data={ROLE_OPTIONS}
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
        title="Send Invitation"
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
});
