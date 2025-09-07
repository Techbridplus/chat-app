// src/api/auth.ts
import { apiClient } from './client';
import type { 
  LoginRequest, 
  RegisterRequest, 
  AuthTokenResponse, 
  User 
} from '../types';

export const authApi = {
  async login(credentials: LoginRequest): Promise<AuthTokenResponse> {
    return apiClient.post('/api/auth/login', credentials);
  },

  async register(userData: RegisterRequest): Promise<User> {
    return apiClient.post('/api/auth/register', userData);
  },

  async getCurrentUser(): Promise<User> {
    return apiClient.get('/api/auth/me');
  },
};