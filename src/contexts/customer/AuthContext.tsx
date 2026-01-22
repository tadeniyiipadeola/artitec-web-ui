'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, LoginCredentials, RegisterData } from '@/types/api';
import { authService } from '@/services/customer/auth.service';
import { useRouter } from 'next/navigation';
import { logger, createLogContext } from '@/utils/logger';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  adminMode: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
  toggleAdminMode: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adminMode, setAdminMode] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if user is already authenticated
    const initAuth = async () => {
      const context = createLogContext('AuthContext');

      try {
        logger.auth('session_check', context);

        if (authService.isAuthenticated()) {
          const currentUser = await authService.getCurrentUser();
          setUser(currentUser);

          logger.auth('session_check', {
            ...context,
            userId: currentUser.id,
            userRole: currentUser.role,
            metadata: { success: true },
          });
        } else {
          logger.debug('No active session found', context);
        }
      } catch (err) {
        const error = err as any;
        // If it's a 404, it just means no active session - this is normal
        if (error?.response?.status === 404) {
          logger.debug('No active session found (404)', context);
        } else {
          // Only log as error if it's not a 404
          logger.warning('Failed to fetch user during session check', context);
          if (error?.response?.status) {
            logger.debug(`API returned status ${error.response.status}`, context);
          }
        }
        authService.clearTokens();
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    const context = createLogContext('AuthContext');

    try {
      setLoading(true);
      setError(null);

      logger.auth('login', {
        ...context,
        metadata: { email: credentials.email },
      });

      const { user } = await authService.login(credentials);
      setUser(user);

      logger.auth('login', {
        ...context,
        userId: user.id,
        userRole: user.role,
        metadata: {
          success: true,
          onboardingCompleted: user.onboardingCompleted,
        },
      });

      // Redirect based on onboarding status
      if (!user.onboardingCompleted) {
        logger.navigation('/login', '/onboarding', {
          ...context,
          userId: user.id,
          userRole: user.role,
        });
        router.push('/onboarding');
      } else {
        // Redirect based on user role to their profile page
        let redirectPath = '/feed';

        // Role-based redirects to profile pages
        switch (user.role) {
          case 'builder':
            redirectPath = `/profile/builder/${user.public_id}`;
            break;
          case 'sales_rep':
            redirectPath = `/profile/builder/sales-rep`;
            break;
          case 'community_admin':
            redirectPath = `/profile/${user.public_id}`;
            break;
          case 'corporate_management':
            // Redirect to Perry Homes builder profile (ORG-PH01)
            redirectPath = `/profile/builder/USR-11CF01A81A08`;
            break;
          case 'buyer':
            redirectPath = '/feed';
            break;
          default:
            redirectPath = '/feed';
        }

        logger.navigation('/login', redirectPath, {
          ...context,
          userId: user.id,
          userRole: user.role,
        });
        router.push(redirectPath);
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Login failed. Please check your credentials.';

      logger.error('Login failed', err, {
        ...context,
        metadata: {
          email: credentials.email,
          errorMessage,
          statusCode: err.response?.status,
        },
      });

      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (data: RegisterData) => {
    const context = createLogContext('AuthContext');

    try {
      setLoading(true);
      setError(null);

      logger.auth('register', {
        ...context,
        metadata: {
          email: data.email,
          role: data.role,
          firstName: data.first_name,
          lastName: data.last_name,
        },
      });

      const { user } = await authService.register(data);
      setUser(user);

      logger.auth('register', {
        ...context,
        userId: user.id,
        userRole: user.role,
        metadata: { success: true },
      });

      logger.navigation('/register', '/onboarding', {
        ...context,
        userId: user.id,
        userRole: user.role,
      });

      router.push('/onboarding');
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Registration failed. Please try again.';

      logger.error('Registration failed', err, {
        ...context,
        metadata: {
          email: data.email,
          role: data.role,
          errorMessage,
          statusCode: err.response?.status,
        },
      });

      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    const context = createLogContext('AuthContext', {
      userId: user?.id,
      userRole: user?.role,
    });

    try {
      setLoading(true);

      logger.auth('logout', context);

      await authService.logout();
      setUser(null);

      logger.auth('logout', {
        ...context,
        metadata: { success: true },
      });

      logger.navigation('/feed', '/login', context);

      router.push('/login');
    } catch (err) {
      logger.error('Logout error', err as Error, context);
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  const toggleAdminMode = () => {
    // Only allow toggling if user is community admin
    if (user?.role === 'community_admin') {
      setAdminMode(!adminMode);
      logger.debug(`Admin mode ${!adminMode ? 'enabled' : 'disabled'}`, createLogContext('AuthContext', {
        userId: user.id,
        userRole: user.role,
      }));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        adminMode,
        login,
        register,
        logout,
        clearError,
        toggleAdminMode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
