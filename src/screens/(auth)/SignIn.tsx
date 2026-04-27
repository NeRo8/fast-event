import { useSignIn } from "@/src/services/api/auth/mutations";
import { useSetCredentials } from "@/src/store/AuthStore";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

const useLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { mutateAsync: signIn, isPending } = useSignIn();

  const setCredentials = useSetCredentials();

  const handleSignIn = async () => {
    const { access, refresh } = await signIn({
      username: email,
      password,
      access: "",
      refresh: "",
    });

    setCredentials(access, refresh);
  };

  return { email, password, setEmail, setPassword, handleSignIn, isPending };
};

export const SignIn = () => {
  const { email, password, setEmail, setPassword, handleSignIn } = useLogin();

  return (
    <View>
      <Text>Sign in to your account</Text>
      <View>
        <View>
          <Text>Email</Text>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />
        </View>
        <View>
          <Text>Password</Text>
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
          />
        </View>
        <Button title="Sign in" onPress={handleSignIn} />
      </View>
    </View>
  );
};
