import { View } from "react-native";

import { yupResolver } from "@hookform/resolvers/yup";
import * as Haptics from "expo-haptics";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet } from "react-native-unistyles";
import * as yup from "yup";

import { Button } from "@components/buttons/Button";
import { Input } from "@components/fields/Input";

import { useSignIn } from "@services/api/auth/mutations";

import { useSetCredentials } from "@store/AuthStore";

type SignInFormValues = {
  email: string;
  password: string;
};

const schema: yup.ObjectSchema<SignInFormValues> = yup
  .object({
    email: yup
      .string()
      .email("Enter a valid email")
      .required("Email is required"),
    password: yup
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(32, "Password must be less than 32 characters")
      .required("Password is required"),
  })
  .required();

const defaultValues: SignInFormValues = {
  email: "artur.duchenko@gmail.com",
  password: "password123",
};

const resolver = yupResolver(schema);

export const SignInForm = () => {
  const setCredentials = useSetCredentials();

  const { mutateAsync: signIn, isPending } = useSignIn();

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<SignInFormValues>({
    defaultValues,
    resolver,
  });

  const onSubmit = async (data: SignInFormValues) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      const { access, refresh } = await signIn(data);
      setCredentials(access, refresh);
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
              placeholder="Email"
              icon="mail-outline"
              value={value}
              onChangeText={onChange}
              error={error?.message}
              editable={!isPending}
              keyboardType="email-address"
              autoComplete="email"
              autoCapitalize="none"
            />
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <Input
              label="Password"
              placeholder="Password"
              icon="lock-closed-outline"
              secureTextEntry
              value={value}
              onChangeText={onChange}
              error={error?.message}
              editable={!isPending}
            />
          )}
        />
      </View>

      <Button
        isPending={isPending}
        disabled={isPending || !isValid}
        onPress={handleSubmit(onSubmit)}
        title="Sign In"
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
