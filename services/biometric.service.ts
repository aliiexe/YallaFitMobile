import { apiClient } from './api';
import { API_CONFIG } from '../constants/config';
import {
    BiometricDataDto,
    CreateBiometricDto
} from '../types';

export const biometricService = {
    // Get biometric history
    async getHistory(): Promise<BiometricDataDto[]> {
        return await apiClient.get<BiometricDataDto[]>(API_CONFIG.ENDPOINTS.BIOMETRIC_HISTORY);
    },

    // Save new biometric record
    async save(data: CreateBiometricDto): Promise<BiometricDataDto> {
        return await apiClient.post<BiometricDataDto>(API_CONFIG.ENDPOINTS.BIOMETRICS, data);
    }
};
