import { Controller, useForm } from "react-hook-form";
import { StyleSheet, View } from "react-native";

import { Button } from "@/src/components/buttons/Button";
import { Input } from "@/src/components/inputs/Input";

import { useSignIn } from "@/src/services/api/auth/mutations";
import { useSetCredentials } from "@/src/store/AuthStore";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Haptics from "expo-haptics";
import * as yup from "yup";

export const SignInForm = () => {
  const setCredentials = useSetCredentials();

  const { mutateAsync: signIn, isPending } = useSignIn();

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm({
    defaultValues,
    resolver,
  });

  const onSubmit = async (data: SignInFormValues) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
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
          name="username"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <Input
              label="Username"
              placeholder="Username"
              icon="mail-outline"
              value={value}
              onChangeText={onChange}
              error={error?.message}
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

type SignInFormValues = {
  username: string;
  password: string;
};

const defaultValues: SignInFormValues = {
  username: "artur.duchenko@gmail.com",
  password: "adminadmin",
};

const schema: yup.ObjectSchema<SignInFormValues> = yup
  .object()
  .shape({
    username: yup.string().email().required("Username is required"),
    password: yup.string().min(8).max(32).required("Password is required"),
  })
  .required();

const resolver = yupResolver(schema);

const styles = StyleSheet.create({
  formWrapper: {
    gap: 24,
  },
  contentWrapper: {
    gap: 16,
  },
});
