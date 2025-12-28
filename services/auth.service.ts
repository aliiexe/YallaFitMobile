import { apiClient } from './api';
import { API_CONFIG } from '../constants/config';
import { AuthResponse, LoginRequest, RegisterRequest } from '../types';
import { storage } from './storage';

export const authService = {
    async login(credentials: LoginRequest): Promise<AuthResponse> {
        const response = await apiClient.post<any>(
            API_CONFIG.ENDPOINTS.LOGIN,
            credentials
        );

        // Normalize response - handle both camelCase (from API) and PascalCase
        const normalizedResponse: AuthResponse = {
            Token: response.token || response.Token,
            User: {
                Id: response.user?.id || response.User?.Id,
                NomComplet: response.user?.nomComplet || response.User?.NomComplet,
                Email: response.user?.email || response.User?.Email,
                Role: response.user?.role || response.User?.Role,
            }
        };

        // Save token and user data
        if (normalizedResponse.Token) {
            await storage.saveToken(normalizedResponse.Token);
            await storage.saveUser(normalizedResponse.User);
        }

        return normalizedResponse;
    },

    async register(data: RegisterRequest): Promise<AuthResponse> {
        const response = await apiClient.post<any>(
            API_CONFIG.ENDPOINTS.REGISTER,
            data
        );

        // Normalize response - handle both camelCase (from API) and PascalCase
        const normalizedResponse: AuthResponse = {
            Token: response.token || response.Token,
            User: {
                Id: response.user?.id || response.User?.Id,
                NomComplet: response.user?.nomComplet || response.User?.NomComplet,
                Email: response.user?.email || response.User?.Email,
                Role: response.user?.role || response.User?.Role,
            }
        };

        // Save token and user data
        if (normalizedResponse.Token) {
            await storage.saveToken(normalizedResponse.Token);
            await storage.saveUser(normalizedResponse.User);
        }

        return normalizedResponse;
    },

    async logout(): Promise<void> {
        await storage.removeToken();
        await storage.removeUser();
        await storage.clear();
    },

    async getCurrentUser() {
        const user = await storage.getUser();
        if (!user) return null;
        
        // Normalize user object - handle both camelCase (from storage) and PascalCase
        return {
            Id: user.Id || user.id,
            NomComplet: user.NomComplet || user.nomComplet,
            Email: user.Email || user.email,
            Role: user.Role || user.role,
        };
    },

    async isAuthenticated(): Promise<boolean> {
        const token = await storage.getToken();
        return !!token;
    },
};
