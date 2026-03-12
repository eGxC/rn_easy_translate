import React, { useEffect, useState } from 'react';
import {
  NavigationContainer,
  NavigatorScreenParams,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../store/useAuthStore';
import { useOnboardingStore } from '../store/useOnboardingStore';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { SocialLoginScreen } from '../screens/SocialLoginScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { TextTranslationScreen } from '../screens/TextTranslationScreen';
import { VoiceTranslationScreen } from '../screens/VoiceTranslationScreen';
import { CameraTranslationScreen } from '../screens/CameraTranslationScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import type {
  RootStackParamList,
  MainTabParamList,
  HomeStackParamList,
} from '../types/navigation';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const MainTab = createBottomTabNavigator<MainTabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();

// Home Stack with nested navigation
const HomeNavigator: React.FC = () => (
  <HomeStack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <HomeStack.Screen
      name="HomeScreen"
      component={HomeScreen}
      options={{ title: 'Home' }}
    />
    <HomeStack.Screen
      name="TextTranslation"
      component={TextTranslationScreen}
      options={{ title: 'Text Translation' }}
    />
    <HomeStack.Screen
      name="VoiceTranslation"
      component={VoiceTranslationScreen}
      options={{ title: 'Voice Translation' }}
    />
    <HomeStack.Screen
      name="CameraTranslation"
      component={CameraTranslationScreen}
      options={{ title: 'Camera Translation' }}
    />
    <HomeStack.Screen
      name="ConversationTranslation"
      component={ConversationScreen}
      options={{ title: 'Conversation' }}
    />
    <HomeStack.Screen
      name="SubtitleTranslation"
      component={SubtitleScreen}
      options={{ title: 'Subtitle' }}
    />
    <HomeStack.Screen
      name="LanguageSelector"
      component={LanguageSelectorScreen}
      options={{ title: 'Select Language' }}
    />
  </HomeStack.Navigator>
);

// Main Tab Navigator
const MainNavigator: React.FC = () => (
  <MainTab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#137fec',
      tabBarInactiveTintColor: '#666666',
      tabBarStyle: {
        backgroundColor: '#1A2A3A',
        borderTopColor: '#2A3A4A',
        height: 60,
        paddingBottom: 8,
      },
      tabBarLabelStyle: {
        fontSize: 11,
        fontWeight: '600',
        marginTop: 4,
      },
    }}
  >
    <MainTab.Screen
      name="Home"
      component={HomeNavigator}
      options={{
        title: 'Home',
        tabBarLabel: 'Home',
        tabBarIcon: ({ color }) => <TabIcon icon="🏠" color={color} />,
      }}
    />
    <MainTab.Screen
      name="Saved"
      component={SavedScreen}
      options={{
        title: 'Saved',
        tabBarLabel: 'Saved',
        tabBarIcon: ({ color }) => <TabIcon icon="⭐" color={color} />,
      }}
    />
    <MainTab.Screen
      name="History"
      component={HistoryScreen}
      options={{
        title: 'History',
        tabBarLabel: 'History',
        tabBarIcon: ({ color }) => <TabIcon icon="⏱" color={color} />,
      }}
    />
    <MainTab.Screen
      name="Settings"
      component={SettingsScreen}
      options={{
        title: 'Settings',
        tabBarLabel: 'Settings',
        tabBarIcon: ({ color }) => <TabIcon icon="⚙️" color={color} />,
      }}
    />
  </MainTab.Navigator>
);

// Splash screen while initializing
const SplashScreen: React.FC = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#101922' }}>
    <ActivityIndicator size="large" color="#137fec" />
    <Text style={{ color: '#FFFFFF', marginTop: 16, fontSize: 14 }}>Loading...</Text>
  </View>
);

// Root Navigator - NO mandatory login!
export const RootNavigator: React.FC = () => {
  const { isLoading: isAuthLoading, checkAuth } = useAuthStore();
  const {
    hasSeenOnboarding,
    hasSeenLoginPrompt,
    markOnboardingComplete,
    markLoginPromptSeen,
  } = useOnboardingStore();

  // Check auth on app startup
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Show splash screen while checking auth
  if (isAuthLoading) {
    return <SplashScreen />;
  }

  // Determine which screen to show
  const shouldShowOnboarding = !hasSeenOnboarding;
  const shouldShowLogin = !hasSeenLoginPrompt;

  return (
    <NavigationContainer>
      <RootStack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* Onboarding - show only on first launch */}
        {shouldShowOnboarding && (
          <RootStack.Screen
            name="Onboarding"
            component={OnboardingScreen}
            options={{
              animationEnabled: false,
            }}
          />
        )}

        {/* Social Login - optional, show only on first launch after onboarding */}
        {shouldShowLogin && (
          <RootStack.Screen
            name="Auth"
            component={SocialLoginScreen}
            options={{
              animationEnabled: false,
            }}
          />
        )}

        {/* Main App - accessible anytime (logged in or guest) */}
        <RootStack.Screen
          name="Main"
          component={MainNavigator}
          options={{
            animationEnabled: false,
          }}
        />
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

// Tab Icon Component
interface TabIconProps {
  icon: string;
  color: string;
}

const TabIcon: React.FC<TabIconProps> = ({ icon }) => (
  <>{icon}</>
);

// Placeholder screens (to be implemented)
const SavedScreen: React.FC = () => {
  const { View, Text } = require('react-native');
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#101922' }}>
      <Text style={{ color: '#FFFFFF' }}>Saved Translations</Text>
    </View>
  );
};

const HistoryScreen: React.FC = () => {
  const { View, Text } = require('react-native');
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#101922' }}>
      <Text style={{ color: '#FFFFFF' }}>Translation History</Text>
    </View>
  );
};

const ConversationScreen: React.FC = () => {
  const { View, Text } = require('react-native');
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#101922' }}>
      <Text style={{ color: '#FFFFFF' }}>Conversation Mode</Text>
    </View>
  );
};

const SubtitleScreen: React.FC = () => {
  const { View, Text } = require('react-native');
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#101922' }}>
      <Text style={{ color: '#FFFFFF' }}>Subtitle Translation</Text>
    </View>
  );
};

const LanguageSelectorScreen: React.FC = () => {
  const { View, Text } = require('react-native');
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#101922' }}>
      <Text style={{ color: '#FFFFFF' }}>Select Language</Text>
    </View>
  );
};
