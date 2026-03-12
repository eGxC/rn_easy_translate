import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Onboarding and login prompt state with automatic persistence
 * Using zustand persist middleware for automatic AsyncStorage handling
 */
interface OnboardingState {
  hasSeenOnboarding: boolean;
  hasSeenLoginPrompt: boolean;
  markOnboardingComplete: () => void;
  markLoginPromptSeen: () => void;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      hasSeenOnboarding: false,
      hasSeenLoginPrompt: false,
      markOnboardingComplete: () => set({ hasSeenOnboarding: true }),
      markLoginPromptSeen: () => set({ hasSeenLoginPrompt: true }),
    }),
    {
      name: 'onboarding-storage', // Key for AsyncStorage
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
