import { useAuthStore } from '../store/useAuthStore';
import type { User } from '../types';

/**
 * Authentication Service - Handles all auth operations
 * Acts as a bridge between screens and the auth store
 */

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
const API_TIMEOUT = 30000; // 30 seconds

interface SignInResponse {
  user: User;
  token: string;
}

interface SignUpResponse {
  user: User;
  token: string;
}

interface CheckAuthResponse {
  user: User | null;
  isAuthenticated: boolean;
}

/**
 * Sign in user with email and password
 * @param email - User email
 * @param password - User password
 * @returns User data
 */
export const signIn = async (email: string, password: string): Promise<User> => {
  if (!email || !password) {
    throw new Error('Email and password are required');
  }

  if (!email.includes('@')) {
    throw new Error('Invalid email format');
  }

  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters');
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    const response = await fetch(`${API_URL}/auth/signin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Sign in failed');
    }

    const data = (await response.json()) as SignInResponse;

    // Store token (in real app, use secure storage)
    if (data.token) {
      // TODO: Store in secure storage
      console.log('Token stored:', data.token);
    }

    // Update auth store
    useAuthStore.getState().setUser(data.user);
    return data.user;
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timeout. Please try again.');
    }
    console.error('Sign in error:', error);
    throw error instanceof Error ? error : new Error('Sign in failed');
  }
};

/**
 * Sign up new user
 * @param email - User email
 * @param password - User password
 * @param name - User name
 * @returns User data
 */
export const signUp = async (
  email: string,
  password: string,
  name: string
): Promise<User> => {
  if (!email || !password || !name) {
    throw new Error('Email, password, and name are required');
  }

  if (!email.includes('@')) {
    throw new Error('Invalid email format');
  }

  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters');
  }

  if (name.trim().length < 2) {
    throw new Error('Name must be at least 2 characters');
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    const response = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Sign up failed');
    }

    const data = (await response.json()) as SignUpResponse;

    // Store token (in real app, use secure storage)
    if (data.token) {
      // TODO: Store in secure storage
      console.log('Token stored:', data.token);
    }

    // Update auth store
    useAuthStore.getState().setUser(data.user);
    return data.user;
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timeout. Please try again.');
    }
    console.error('Sign up error:', error);
    throw error instanceof Error ? error : new Error('Sign up failed');
  }
};

/**
 * Check if user is authenticated
 * @returns User data if authenticated, null otherwise
 */
export const checkAuth = async (): Promise<User | null> => {
  try {
    // TODO: Get token from secure storage
    const token = undefined; // Retrieve from secure storage

    if (!token) {
      useAuthStore.getState().setUser(null);
      return null;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    const response = await fetch(`${API_URL}/auth/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      useAuthStore.getState().setUser(null);
      return null;
    }

    const data = (await response.json()) as CheckAuthResponse;
    useAuthStore.getState().setUser(data.user || null);
    return data.user || null;
  } catch (error) {
    console.error('Auth check error:', error);
    useAuthStore.getState().setUser(null);
    return null;
  }
};

/**
 * Sign out user
 */
export const signOut = async (): Promise<void> => {
  try {
    // TODO: Get token from secure storage
    const token = undefined; // Retrieve from secure storage

    if (token) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

      await fetch(`${API_URL}/auth/signout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
    }

    // Clear token from secure storage
    // TODO: Implement secure storage cleanup

    useAuthStore.getState().setUser(null);
  } catch (error) {
    console.error('Sign out error:', error);
    // Still clear local state even if API call fails
    useAuthStore.getState().setUser(null);
  }
};

/**
 * Update user profile
 * @param user - Partial user data to update
 * @returns Updated user data
 */
export const updateProfile = async (
  user: Partial<Omit<User, 'id'>>
): Promise<User> => {
  try {
    // TODO: Get token from secure storage
    const token = undefined; // Retrieve from secure storage

    if (!token) {
      throw new Error('Not authenticated');
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    const response = await fetch(`${API_URL}/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(user),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error('Failed to update profile');
    }

    const data = (await response.json()) as { user: User };
    useAuthStore.getState().setUser(data.user);
    return data.user;
  } catch (error) {
    console.error('Update profile error:', error);
    throw error instanceof Error ? error : new Error('Update profile failed');
  }
};

/**
 * Request password reset
 * @param email - User email
 */
export const requestPasswordReset = async (email: string): Promise<void> => {
  if (!email || !email.includes('@')) {
    throw new Error('Invalid email format');
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    const response = await fetch(`${API_URL}/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error('Failed to request password reset');
    }
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timeout. Please try again.');
    }
    console.error('Password reset error:', error);
    throw error instanceof Error ? error : new Error('Password reset failed');
  }
};

/**
 * Get current authenticated user
 * @returns Current user or null
 */
export const getCurrentUser = (): User | null => {
  return useAuthStore.getState().user;
};

/**
 * Check if user is authenticated
 * @returns true if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  return useAuthStore.getState().isAuthenticated;
};
