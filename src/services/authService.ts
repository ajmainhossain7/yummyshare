import { api } from '@/lib/axios';
import { ApiResponse } from '@/types/api';
import { User } from '@/types/auth';
import Cookies from 'js-cookie';

export const authService = {
  async register(name: string, email: string, password: string): Promise<User> {
    const response = await api.post<ApiResponse<User & { token: string }>>('/auth/register', {
      name,
      email,
      password,
    });
    
    const data = response.data.data;
    if (!data) throw new Error(response.data.error || 'Registration failed');
    
    Cookies.set('token', data.token, { expires: 7 });
    return data;
  },

  async login(email: string, password: string): Promise<User> {
    const response = await api.post<ApiResponse<User & { token: string }>>('/auth/login', {
      email,
      password,
    });
    
    const data = response.data.data;
    if (!data) throw new Error(response.data.error || 'Login failed');
    
    Cookies.set('token', data.token, { expires: 7 });
    return data;
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout');
    Cookies.remove('token');
  },

  async getMe(): Promise<User> {
    const response = await api.get<ApiResponse<User>>('/auth/me');
    const data = response.data.data;
    if (!data) throw new Error(response.data.error || 'Failed to fetch user session');
    return data;
  },

  async googleLogin(idToken: string): Promise<User> {
    const response = await api.post<ApiResponse<User & { token: string }>>('/auth/google', {
      idToken,
    });
    const data = response.data.data;
    if (!data) throw new Error(response.data.error || 'Google login failed');
    Cookies.set('token', data.token, { expires: 7 });
    return data;
  },
};

