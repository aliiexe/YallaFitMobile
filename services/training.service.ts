import { apiClient } from './api';
import { API_CONFIG } from '../constants/config';
import {
    SaveTrainingSessionDto,
    TrainingSessionHistoryDto,
    TrainingSessionDetailDto,
    SportifStatsDto
} from '../types';

export const trainingService = {
    // Start a new training session (optional, depending on backend logic if stateful)
    // Assuming this returns a session ID or object
    async startSession(programId: number, seanceId: number): Promise<any> {
        return await apiClient.post(API_CONFIG.ENDPOINTS.START_SESSION, { programId, seanceId });
    },

    // Save a completed training session
    async saveSession(data: SaveTrainingSessionDto): Promise<void> {
        return await apiClient.post(API_CONFIG.ENDPOINTS.TRAINING_SESSIONS, data);
    },

    // Get training history
    async getHistory(): Promise<TrainingSessionHistoryDto[]> {
        return await apiClient.get<TrainingSessionHistoryDto[]>(API_CONFIG.ENDPOINTS.MY_TRAINING_HISTORY);
    },

    // Get specific session details
    // Note: Endpoint matching might need adjustment if not in config
    // Assuming standard REST pattern /api/TrainingSession/{id} if available, or just from history
    async getSessionDetails(id: number): Promise<TrainingSessionDetailDto> {
        // API_CONFIG doesn't explicit have SESSION_BY_ID under Training, let's assume standard pattern
        return await apiClient.get<TrainingSessionDetailDto>(`${API_CONFIG.ENDPOINTS.TRAINING_SESSIONS}/${id}`);
    },

    // Get training stats (for dashboard)
    async getStats(): Promise<SportifStatsDto> {
        return await apiClient.get<SportifStatsDto>(API_CONFIG.ENDPOINTS.TRAINING_STATS);
    }
};
