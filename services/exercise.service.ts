import { apiClient } from './api';
import { API_CONFIG } from '../constants/config';
import {
    ExerciceDto,
    CreateExerciceDto
} from '../types';

export const exerciseService = {
    // Get all exercises
    async getAll(): Promise<ExerciceDto[]> {
        return await apiClient.get<ExerciceDto[]>(API_CONFIG.ENDPOINTS.EXERCISES);
    },

    // Get exercise by ID
    async getById(id: number): Promise<ExerciceDto> {
        return await apiClient.get<ExerciceDto>(API_CONFIG.ENDPOINTS.EXERCISE_BY_ID(id));
    },

    // Create a new exercise
    async create(data: CreateExerciceDto): Promise<ExerciceDto> {
        return await apiClient.post<ExerciceDto>(API_CONFIG.ENDPOINTS.EXERCISES, data);
    },

    // Update an exercise
    async update(id: number, data: Partial<CreateExerciceDto>): Promise<void> {
        await apiClient.put(`${API_CONFIG.ENDPOINTS.EXERCISES}/${id}`, data);
    },

    // Delete an exercise
    async delete(id: number): Promise<void> {
        await apiClient.delete(API_CONFIG.ENDPOINTS.EXERCISE_BY_ID(id));
    },

    // Search exercises (mock search since backend likely just returns all for now, filter client side if needed)
    async search(query: string): Promise<ExerciceDto[]> {
        const allExercises = await this.getAll();
        if (!query) return allExercises;

        const lowerQuery = query.toLowerCase();
        return allExercises.filter(ex =>
            ex.Nom.toLowerCase().includes(lowerQuery) ||
            (ex.MuscleCible && ex.MuscleCible.toLowerCase().includes(lowerQuery))
        );
    }
};
