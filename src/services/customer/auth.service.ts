import { apiClient } from '../api/client';
import { LoginCredentials, RegisterData, AuthTokens, User, APILoginResponse, APIUserResponse } from '@/types/api';

// Helper function to transform API user response to frontend User type
function transformUserResponse(apiUser: APIUserResponse): User {
  return {
    id: apiUser.public_id,
    public_id: apiUser.public_id,
    email: apiUser.email,
    firstName: apiUser.first_name,
    lastName: apiUser.last_name,
    phoneNumber: apiUser.phone_e164,
    role: apiUser.role.key as any,
    isEmailVerified: apiUser.is_email_verified,
    onboardingCompleted: apiUser.onboarding_completed,
    planTier: apiUser.plan_tier,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop', // Default avatar matching AdminProfile
    createdAt: apiUser.created_at,
    updatedAt: apiUser.updated_at,
  };
}

class AuthService {
  private readonly TOKEN_KEY = 'access_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';
  private readonly USER_KEY = 'user';

  async login(credentials: LoginCredentials): Promise<{ user: User; tokens: AuthTokens }> {
    console.log('[AuthService] Login attempt for:', credentials.email);

    try {
      const response = await apiClient.post<APILoginResponse>('/auth/login', credentials);
      console.log('[AuthService] Login successful:', response.user.email);

      this.setTokens(response.access_token, response.refresh_token);

      // Transform API user response to frontend format
      const user = transformUserResponse(response.user);
      this.setUser(user);

      const tokens: AuthTokens = {
        access_token: response.access_token,
        refresh_token: response.refresh_token,
      };

      return { user, tokens };
    } catch (error: any) {
      console.error('[AuthService] Login failed:', error.response?.data || error.message);
      throw error;
    }
  }

  async register(data: RegisterData): Promise<{ user: User; tokens: AuthTokens }> {
    const response = await apiClient.post<APILoginResponse>('/auth/register', data);

    this.setTokens(response.access_token, response.refresh_token);

    // Transform API user response to frontend format
    const user = transformUserResponse(response.user);
    this.setUser(user);

    const tokens: AuthTokens = {
      access_token: response.access_token,
      refresh_token: response.refresh_token,
    };

    return { user, tokens };
  }

  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.clearTokens();
    }
  }

  async getCurrentUser(): Promise<User> {
    const apiUser = await apiClient.get<APIUserResponse>('/me');
    const user = transformUserResponse(apiUser);
    this.setUser(user);
    return user;
  }

  async refreshToken(): Promise<AuthTokens> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await apiClient.post<AuthTokens>('/auth/refresh', {
      refresh_token: refreshToken,
    });

    this.setTokens(response.access_token, response.refresh_token);
    return response;
  }

  // Token management
  setTokens(accessToken: string, refreshToken: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.TOKEN_KEY, accessToken);
      localStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken);
    }
  }

  getAccessToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(this.TOKEN_KEY);
    }
    return null;
  }

  getRefreshToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(this.REFRESH_TOKEN_KEY);
    }
    return null;
  }

  clearTokens(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.REFRESH_TOKEN_KEY);
      localStorage.removeItem(this.USER_KEY);
    }
  }

  // User management
  setUser(user: User): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    }
  }

  getUser(): User | null {
    if (typeof window !== 'undefined') {
      const userStr = localStorage.getItem(this.USER_KEY);
      return userStr ? JSON.parse(userStr) : null;
    }
    return null;
  }

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }
}

export const authService = new AuthService();
