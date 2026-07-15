'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState } from '@/types/auth';
import { authService } from '@/services/authService';
import Cookies from 'js-cookie';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<User>;
  register: (name: string, email: string, password: string) => Promise<User>;
  loginWithGoogle: (idToken: string) => Promise<User>;
  logout: () => Promise<void>;
  clearError: () => void;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const user = await authService.getMe();
        const token = Cookies.get('token') || null;
        setState({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        });
      } catch (err) {
        setState({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string): Promise<User> => {
    setState((prev) => ({ ...prev, isLoading: true }));
    setError(null);
    try {
      const user = await authService.login(email, password);
      const token = Cookies.get('token') || null;
      setState({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
      });
      return user;
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || 'Login failed';
      setError(msg);
      setState((prev) => ({ ...prev, isLoading: false }));
      throw new Error(msg);
    }
  };

  const register = async (name: string, email: string, password: string): Promise<User> => {
    setState((prev) => ({ ...prev, isLoading: true }));
    setError(null);
    try {
      const user = await authService.register(name, email, password);
      const token = Cookies.get('token') || null;
      setState({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
      });
      return user;
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || 'Registration failed';
      setError(msg);
      setState((prev) => ({ ...prev, isLoading: false }));
      throw new Error(msg);
    }
  };

  const loginWithGoogle = async (idToken: string): Promise<User> => {
    setState((prev) => ({ ...prev, isLoading: true }));
    setError(null);
    try {
      const user = await authService.googleLogin(idToken);
      const token = Cookies.get('token') || null;
      setState({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
      });
      return user;
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || 'Google login failed';
      setError(msg);
      setState((prev) => ({ ...prev, isLoading: false }));
      throw new Error(msg);
    }
  };

  const logout = async () => {
    setState((prev) => ({ ...prev, isLoading: true }));
    try {
      await authService.logout();
    } catch (err) {
      console.error('Logout error on server:', err);
    } finally {
      setState({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      });
      setError(null);
    }
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider value={{ ...state, login, register, loginWithGoogle, logout, error, clearError }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

