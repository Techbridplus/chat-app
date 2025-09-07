
// src/store/authStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthState, User } from '../types';
import { authApi } from '../api';
import { toast } from 'react-hot-toast';

interface AuthStore extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, username: string, password: string) => Promise<boolean>;
  logout: () => void;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Actions
      login: async (email: string, password: string): Promise<boolean> => {
        try {
          set({ isLoading: true, error: null });
          
          const response = await authApi.login({ email, password });
          
          // Store token and user data
          localStorage.setItem('chat_token', response.access_token);
          localStorage.setItem('chat_user', JSON.stringify(response.user));
          
          set({
            user: response.user,
            token: response.access_token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          
          toast.success('Login successful!');
          return true;
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || 'Login failed';
          set({ 
            isLoading: false, 
            error: errorMessage,
            isAuthenticated: false,
          });
          toast.error(errorMessage);
          return false;
        }
      },

      register: async (email: string, username: string, password: string): Promise<boolean> => {
        try {
          set({ isLoading: true, error: null });
          
          await authApi.register({ email, username, password });
          
          // Auto-login after registration
          const loginSuccess = await get().login(email, password);
          
          if (loginSuccess) {
            toast.success('Registration successful!');
          }
          
          return loginSuccess;
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || 'Registration failed';
          set({ 
            isLoading: false, 
            error: errorMessage,
            isAuthenticated: false,
          });
          toast.error(errorMessage);
          return false;
        }
      },

      logout: () => {
        localStorage.removeItem('chat_token');
        localStorage.removeItem('chat_user');
        
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
        
        toast.success('Logged out successfully');
      },

      setUser: (user: User | null) => set({ user, isAuthenticated: !!user }),
      setToken: (token: string | null) => set({ token }),
      setLoading: (isLoading: boolean) => set({ isLoading }),
      setError: (error: string | null) => set({ error }),
    }),
    {
      name: 'chat-auth-storage',
      partialize: (state) => {        
        return {
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }},
    }
  )
);
