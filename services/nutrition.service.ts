import { apiClient } from './api';
import { API_CONFIG } from '../constants/config';
import {
    GenerateMealPlanRequest,
    GenerateMealPlanResponse,
    NutritionPlanSummaryDto,
    FoodAnalysisResponse,
    MealDto
} from '../types';

export const nutritionService = {
    // Generate a new AI nutrition plan
    async generatePlan(data: GenerateMealPlanRequest): Promise<GenerateMealPlanResponse> {
        return await apiClient.post<GenerateMealPlanResponse>(API_CONFIG.ENDPOINTS.GENERATE_PLAN, data);
    },

    // Get all nutrition plans for the user
    async getPlans(): Promise<NutritionPlanSummaryDto[]> {
        return await apiClient.get<NutritionPlanSummaryDto[]>(API_CONFIG.ENDPOINTS.NUTRITION_PLANS);
    },

    // Get specific plan details
    async getPlanById(id: number): Promise<GenerateMealPlanResponse> {
        return await apiClient.get<GenerateMealPlanResponse>(API_CONFIG.ENDPOINTS.PLAN_BY_ID(id));
    },

    // Analyze a food photo
    // Takes a URI string or object suitable for FormData
    async analyzePhoto(photoUri: string): Promise<FoodAnalysisResponse> {
        // Create form data
        const formData = new FormData();
        // React Native specific FormData handling for files
        const filename = photoUri.split('/').pop();
        const match = /\.(\w+)$/.exec(filename || '');
        const type = match ? `image/${match[1]}` : 'image/jpeg';

        formData.append('image', {
            uri: photoUri,
            name: filename,
            type,
        } as any);

        // Uses uploadFile method from api client which sets multipart/form-data
        return await apiClient.uploadFile<FoodAnalysisResponse>(API_CONFIG.ENDPOINTS.ANALYZE_PHOTO, formData);
    },

    // Get daily tracking summary
    // This endpoint might need date parameter
    async getDailyTracking(date: string): Promise<any> {
        return await apiClient.get(`${API_CONFIG.ENDPOINTS.DAILY_TRACKING}?date=${date}`);
    }
};
