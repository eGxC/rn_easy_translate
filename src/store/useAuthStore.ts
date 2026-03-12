import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  signIn: async (email, password) => {
    set({ isLoading: true });
    try {
      // TODO: Implement Appwrite authentication
      console.log('Sign in:', email, password);
      // Temporary mock user
      const mockUser: User = {
        id: '1',
        email,
        name: email.split('@')[0],
        isPremium: false,
      };
      set({ user: mockUser, isAuthenticated: true });
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  signUp: async (email, password, name) => {
    set({ isLoading: true });
    try {
      // TODO: Implement Appwrite authentication
      console.log('Sign up:', email, password, name);
      const mockUser: User = {
        id: '1',
        email,
        name,
        isPremium: false,
      };
      set({ user: mockUser, isAuthenticated: true });
    } catch (error) {
      console.error('Sign up error:', error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  signOut: async () => {
    set({ isLoading: true });
    try {
      // TODO: Implement Appwrite sign out
      set({ user: null, isAuthenticated: false });
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  checkAuth: async () => {
    set({ isLoading: true });
    try {
      // TODO: Check Appwrite session
      // For now, set to not authenticated
      set({ user: null, isAuthenticated: false });
    } catch (error) {
      console.error('Check auth error:', error);
      set({ user: null, isAuthenticated: false });
    } finally {
      set({ isLoading: false });
    }
  },
  }),
  {
    name: 'auth-storage',
    storage: createJSONStorage(() => AsyncStorage),
  }
));
