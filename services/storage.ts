import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';

const isWeb = Platform.OS === 'web';

export const storage = {
    // Token management (SecureStore for native, AsyncStorage for web)
    async saveToken(token: string): Promise<void> {
        try {
            if (isWeb) {
                await AsyncStorage.setItem(TOKEN_KEY, token);
            } else {
                await SecureStore.setItemAsync(TOKEN_KEY, token);
            }
        } catch (error) {
            console.error('Error saving token:', error);
        }
    },

    async getToken(): Promise<string | null> {
        try {
            if (isWeb) {
                return await AsyncStorage.getItem(TOKEN_KEY);
            } else {
                return await SecureStore.getItemAsync(TOKEN_KEY);
            }
        } catch (error) {
            console.error('Error getting token:', error);
            return null;
        }
    },

    async removeToken(): Promise<void> {
        try {
            if (isWeb) {
                await AsyncStorage.removeItem(TOKEN_KEY);
            } else {
                await SecureStore.deleteItemAsync(TOKEN_KEY);
            }
        } catch (error) {
            console.error('Error removing token:', error);
        }
    },

    // User data (AsyncStorage for non-sensitive data)
    async saveUser(user: any): Promise<void> {
        try {
            console.log('Storage: Saving user:', JSON.stringify(user, null, 2));
            await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
        } catch (error) {
            console.error('Error saving user:', error);
        }
    },

    async getUser(): Promise<any | null> {
        try {
            const userData = await AsyncStorage.getItem(USER_KEY);
            const user = userData ? JSON.parse(userData) : null;
            console.log('Storage: Retrieved user:', JSON.stringify(user, null, 2));
            return user;
        } catch (error) {
            console.error('Error getting user:', error);
            return null;
        }
    },

    async removeUser(): Promise<void> {
        try {
            await AsyncStorage.removeItem(USER_KEY);
        } catch (error) {
            console.error('Error removing user:', error);
        }
    },

    // General storage methods
    async setItem(key: string, value: string): Promise<void> {
        try {
            await AsyncStorage.setItem(key, value);
        } catch (error) {
            console.error(`Error saving ${key}:`, error);
        }
    },

    async getItem(key: string): Promise<string | null> {
        try {
            return await AsyncStorage.getItem(key);
        } catch (error) {
            console.error(`Error getting ${key}:`, error);
            return null;
        }
    },

    async removeItem(key: string): Promise<void> {
        try {
            await AsyncStorage.removeItem(key);
        } catch (error) {
            console.error(`Error removing ${key}:`, error);
        }
    },

    async clear(): Promise<void> {
        try {
            await AsyncStorage.clear();
            if (!isWeb) {
                await SecureStore.deleteItemAsync(TOKEN_KEY);
            }
        } catch (error) {
            console.error('Error clearing storage:', error);
        }
    },
};
