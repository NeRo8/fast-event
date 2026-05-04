import { View } from "react-native";

import { StyleSheet } from "react-native-unistyles";

import {
  ChooseOrganizationForm,
  ChooseOrganizationFormValues,
} from "@components/forms/ChooseOrganizationForm";

import { ChooseOrganizationScreenProps } from "@navigations/types";

import {
  useSetRememberOrganizationId,
  useSetSelectedOrganization,
} from "@store/AppStore";

export const ChooseOrganizationScreen = ({
  navigation,
}: ChooseOrganizationScreenProps) => {
  const setRememberOrganizationId = useSetRememberOrganizationId();
  const setSelectedOrganization = useSetSelectedOrganization();

  const onSuccess = (data: ChooseOrganizationFormValues) => {
    setRememberOrganizationId(data.rememberOrganizationId);
    setSelectedOrganization(data.organizationId);

    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.reset({ index: 0, routes: [{ name: "Main" }] });
    }
  };

  return (
    <View style={styles.screen}>
      <ChooseOrganizationForm onSuccess={onSuccess} />
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.systemBackground,
  },
}));
