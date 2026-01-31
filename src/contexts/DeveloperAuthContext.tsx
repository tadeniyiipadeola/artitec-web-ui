'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/services/api/client';

interface DeveloperUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'developer' | 'admin';
}

interface DeveloperLoginCredentials {
  email: string;
  password: string;
}

interface DeveloperAuthContextType {
  user: DeveloperUser | null;
  loading: boolean;
  error: string | null;
  login: (credentials: DeveloperLoginCredentials) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

const DeveloperAuthContext = createContext<DeveloperAuthContextType | undefined>(undefined);

export function DeveloperAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DeveloperUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Check if developer is already authenticated
    const initAuth = () => {
      try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('dev_access_token') : null;
        const storedUser = typeof window !== 'undefined' ? localStorage.getItem('dev_user') : null;

        if (token && storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (err) {
        console.error('Failed to load developer session:', err);
        clearDevTokens();
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (credentials: DeveloperLoginCredentials) => {
    try {
      setLoading(true);
      setError(null);

      console.log('[DeveloperAuth] Attempting login for:', credentials.email);

      // Development mode: Accept any email/password for now
      // TODO: Replace with real authentication when backend endpoint is ready
      if (credentials.email && credentials.password) {
        console.log('[DeveloperAuth] Using development authentication');

        // Generate mock tokens
        const mockAccessToken = 'dev_token_' + Math.random().toString(36).substring(7);
        const mockRefreshToken = 'dev_refresh_' + Math.random().toString(36).substring(7);

        // Store developer tokens separately from user tokens
        if (typeof window !== 'undefined') {
          localStorage.setItem('dev_access_token', mockAccessToken);
          localStorage.setItem('dev_refresh_token', mockRefreshToken);
        }

        const developerUser: DeveloperUser = {
          id: 'dev_' + Math.random().toString(36).substring(7),
          email: credentials.email,
          firstName: 'Developer',
          lastName: 'User',
          role: 'developer',
        };

        if (typeof window !== 'undefined') {
          localStorage.setItem('dev_user', JSON.stringify(developerUser));
        }

        setUser(developerUser);

        console.log('[DeveloperAuth] Login successful (development mode)');

        // Redirect to developer dashboard
        router.push('/developer/dashboard');
      } else {
        throw new Error('Email and password are required');
      }

      /*
      // Production authentication (uncomment when backend endpoint is ready):
      const response = await apiClient.post<{
        access_token: string;
        refresh_token: string;
        user: {
          public_id: string;
          email: string;
          first_name: string;
          last_name: string;
          role: { key: string };
        };
      }>('/auth/developer-login', credentials);

      if (typeof window !== 'undefined') {
        localStorage.setItem('dev_access_token', response.access_token);
        localStorage.setItem('dev_refresh_token', response.refresh_token);
      }

      const developerUser: DeveloperUser = {
        id: response.user.public_id,
        email: response.user.email,
        firstName: response.user.first_name,
        lastName: response.user.last_name,
        role: 'developer',
      };

      if (typeof window !== 'undefined') {
        localStorage.setItem('dev_user', JSON.stringify(developerUser));
      }

      setUser(developerUser);
      router.push('/developer/dashboard');
      */
    } catch (err: any) {
      const errorMessage = err.message || err.response?.data?.message || 'Login failed. Please check your credentials.';
      console.error('[DeveloperAuth] Login failed:', errorMessage);
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearDevTokens();
    setUser(null);
    router.push('/developer-login');
  };

  const clearError = () => {
    setError(null);
  };

  const clearDevTokens = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('dev_access_token');
      localStorage.removeItem('dev_refresh_token');
      localStorage.removeItem('dev_user');
    }
  };

  return (
    <DeveloperAuthContext.Provider
      value={{
        user,
        loading,
        error,
        login,
        logout,
        clearError,
      }}
    >
      {children}
    </DeveloperAuthContext.Provider>
  );
}

export function useDeveloperAuth() {
  const context = useContext(DeveloperAuthContext);
  if (context === undefined) {
    throw new Error('useDeveloperAuth must be used within a DeveloperAuthProvider');
  }
  return context;
}
