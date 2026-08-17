import type { ApiResponse } from '../types/common';
import type { LoginCredentials, RegisterPayload, User } from '../types/user';
import { api } from './api';

const demoUser: User = {
  id: 'user-1',
  name: 'Ava Morgan',
  email: 'ava@gardener.example',
  phone: '+1 (555) 018-4420',
  role: 'manager',
  avatarUrl: '/images/testimonial-1.jpg',
};

export const authService = {
  async login(credentials: LoginCredentials): Promise<ApiResponse<User>> {
    if (import.meta.env.VITE_USE_REAL_API === 'true') {
      return api.post<ApiResponse<User>>('/auth/login', credentials);
    }

    return Promise.resolve({
      data: demoUser,
      message: 'Signed in with demo Gardener account.',
    });
  },

  async register(payload: RegisterPayload): Promise<ApiResponse<User>> {
    if (import.meta.env.VITE_USE_REAL_API === 'true') {
      return api.post<ApiResponse<User>>('/auth/register', payload);
    }

    return Promise.resolve({
      data: {
        ...demoUser,
        id: 'user-2',
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
      },
      message: 'Demo Gardener account created.',
    });
  },
};
