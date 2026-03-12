export type RootStackParamList = {
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Saved: undefined;
  History: undefined;
  Settings: undefined;
};

export type HomeStackParamList = {
  HomeScreen: undefined;
  TextTranslation: undefined;
  VoiceTranslation: undefined;
  CameraTranslation: undefined;
  ConversationTranslation: undefined;
  SubtitleTranslation: undefined;
  LanguageSelector: {
    type: 'source' | 'target';
    onSelect: (languageCode: string) => void;
  };
};

export type SettingsStackParamList = {
  SettingsScreen: undefined;
  OfflineLanguages: undefined;
  VoiceSettings: undefined;
  Premium: undefined;
  HelpFeedback: undefined;
  PrivacyPolicy: undefined;
};
