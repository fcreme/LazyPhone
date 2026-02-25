import { create } from 'zustand';
import type { GitHubUser } from '../types/github';
import { setAuthToken } from '../api/client';
import { getCurrentUser } from '../api/user';
import { storage } from '../utils/storage';

interface AuthState {
  token: string | null;
  user: GitHubUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setToken: (token: string) => Promise<void>;
  loadToken: () => Promise<void>;
  fetchUser: () => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  user: null,
  isLoading: true,
  isAuthenticated: false,

  setToken: async (token: string) => {
    storage.set('github_token', token);
    setAuthToken(token);
    set({ token, isAuthenticated: true });
    await get().fetchUser();
  },

  loadToken: async () => {
    try {
      const token = storage.getString('github_token');
      if (token) {
        setAuthToken(token);
        set({ token, isAuthenticated: true });
        await get().fetchUser();
      }
    } catch (error) {
      console.error('Failed to load token:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchUser: async () => {
    try {
      const user = await getCurrentUser();
      set({ user });
    } catch (error) {
      console.error('Failed to fetch user:', error);
      get().logout();
    }
  },

  logout: () => {
    storage.delete('github_token');
    setAuthToken(null);
    set({ token: null, user: null, isAuthenticated: false });
  },
}));
