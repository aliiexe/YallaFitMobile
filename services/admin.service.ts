import { apiClient } from './api';
import { API_CONFIG } from '../constants/config';
import { AdminStatsDto, UserDto, ProgrammeListDto, RecentUserDto, TopProgramDto, CreateUserDto } from '../types';

export const adminService = {
    // Get admin dashboard statistics
    async getStats(): Promise<AdminStatsDto> {
        return await apiClient.get<AdminStatsDto>(API_CONFIG.ENDPOINTS.ADMIN_STATS);
    },

    // Get all users (Admin only)
    async getAllUsers(): Promise<UserDto[]> {
        return await apiClient.get<UserDto[]>('/api/user/all');
    },

    // Get recent users
    async getRecentUsers(count: number = 10): Promise<RecentUserDto[]> {
        return await apiClient.get<RecentUserDto[]>(`${API_CONFIG.ENDPOINTS.ADMIN_RECENT_USERS}?count=${count}`);
    },

    // Get top programs
    async getTopPrograms(count: number = 5): Promise<TopProgramDto[]> {
        return await apiClient.get<TopProgramDto[]>(`${API_CONFIG.ENDPOINTS.ADMIN_TOP_PROGRAMS}?count=${count}`);
    },

    // Create user
    async createUser(data: CreateUserDto): Promise<UserDto> {
        return await apiClient.post<UserDto>(API_CONFIG.ENDPOINTS.USERS, data);
    },

    // Delete user
    async deleteUser(id: number): Promise<void> {
        await apiClient.delete(API_CONFIG.ENDPOINTS.USER_BY_ID(id));
    },

    // Get all programs (Admin view)
    async getAllPrograms(): Promise<ProgrammeListDto[]> {
        // Assuming admin can see all programs via existing endpoint or specific one
        // Using generic programs endpoint for now, usually returns all for admin
        return await apiClient.get<ProgrammeListDto[]>(API_CONFIG.ENDPOINTS.PROGRAMS);
    }
};
