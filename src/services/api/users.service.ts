import { apiClient } from './client';
import { User } from '@/types/api';

export interface UsersResponse {
  users: User[];
  total: number;
  page: number;
  pages: number;
}

class UsersService {
  // Get all users (admin only)
  async getUsers(page = 1, limit = 50): Promise<UsersResponse> {
    return apiClient.get<UsersResponse>(`/users?page=${page}&limit=${limit}`);
  }

  // Get user by ID
  async getUser(userId: string): Promise<User> {
    return apiClient.get<User>(`/users/${userId}`);
  }

  // Search users
  async searchUsers(query: string): Promise<User[]> {
    return apiClient.get<User[]>(`/users/search?q=${encodeURIComponent(query)}`);
  }

  // Get users by role
  async getUsersByRole(role: string): Promise<User[]> {
    return apiClient.get<User[]>(`/users/role/${role}`);
  }
}

export const usersService = new UsersService();
