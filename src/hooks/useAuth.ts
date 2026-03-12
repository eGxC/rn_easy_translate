import { useCallback, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import * as authService from '../services/authService';
import type { User } from '../types';

/**
 * Custom hook for authentication operations
 * Provides easy access to auth functionality
 */
export const useAuth = () => {
  const store = useAuthStore();

  // Check auth on mount
  useEffect(() => {
    store.checkAuth();
  }, [store]);

  const signIn = useCallback(
    async (email: string, password: string) => {
      try {
        const user = await authService.signIn(email, password);
        return user;
      } catch (error) {
        console.error('Sign in hook error:', error);
        throw error;
      }
    },
    []
  );

  const signUp = useCallback(
    async (email: string, password: string, name: string) => {
      try {
        const user = await authService.signUp(email, password, name);
        return user;
      } catch (error) {
        console.error('Sign up hook error:', error);
        throw error;
      }
    },
    []
  );

  const signOut = useCallback(async () => {
    try {
      await authService.signOut();
    } catch (error) {
      console.error('Sign out hook error:', error);
      throw error;
    }
  }, []);

  const checkAuth = useCallback(async () => {
    try {
      const user = await authService.checkAuth();
      return user;
    } catch (error) {
      console.error('Check auth hook error:', error);
      throw error;
    }
  }, []);

  const updateProfile = useCallback(
    async (userData: Partial<Omit<User, 'id'>>) => {
      try {
        const user = await authService.updateProfile(userData);
        return user;
      } catch (error) {
        console.error('Update profile hook error:', error);
        throw error;
      }
    },
    []
  );

  const requestPasswordReset = useCallback(async (email: string) => {
    try {
      await authService.requestPasswordReset(email);
    } catch (error) {
      console.error('Password reset hook error:', error);
      throw error;
    }
  }, []);

  return {
    // State
    user: store.user,
    isAuthenticated: store.isAuthenticated,
    isLoading: store.isLoading,

    // Actions
    signIn,
    signUp,
    signOut,
    checkAuth,
    updateProfile,
    requestPasswordReset,
  };
};
