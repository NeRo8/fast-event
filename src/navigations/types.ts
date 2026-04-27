export type AuthStackParamList = {
  SignIn: undefined;
};

export type MainStackParamList = {
  Events: undefined;
  Profile: undefined;
  Groups: undefined;
};

export type GlobalStackParamList = {
  Main: MainStackParamList;
  Event: { eventId: number };
  ChooseOrganization: undefined;
};
