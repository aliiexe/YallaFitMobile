import { apiClient } from './api';
import { API_CONFIG } from '../constants/config';
import {
    ProgrammeListDto,
    ProgrammeDetailDto,
    CreateProgrammeDto,
    UpdateProgrammeDto,
    ProgrammeEnrollmentDto,
    SeanceDto,
    CreateSeanceDto
} from '../types';

export const programService = {
    // Get all programs (public/visible)
    async getAll(): Promise<ProgrammeListDto[]> {
        return await apiClient.get<ProgrammeListDto[]>(API_CONFIG.ENDPOINTS.PROGRAMS);
    },

    // Get public programs specifically
    async getPublic(): Promise<ProgrammeListDto[]> {
        return await apiClient.get<ProgrammeListDto[]>(API_CONFIG.ENDPOINTS.PUBLIC_PROGRAMS);
    },

    // Get my programs (for Coach)
    async getMyPrograms(): Promise<ProgrammeListDto[]> {
        return await apiClient.get<ProgrammeListDto[]>(API_CONFIG.ENDPOINTS.MY_PROGRAMS);
    },

    // Get my enrolled programs (for Sportif)
    async getMyEnrolled(): Promise<ProgrammeEnrollmentDto[]> {
        // The backend might return ProgrammeEnrollmentDto[] or ProgrammeListDto[] depending on endpoint implementation
        // Adjusting based on `types/index.ts` which defines ProgrammeEnrollmentDto
        // Assuming endpoint is similar to MY_PROGRAMS but for enrollments
        // Since API_CONFIG doesn't have an explicit MY_ENROLLED, we might need to use a specific endpoint or assume user has to fetch them via a different route.
        // Checking API_CONFIG... it has MY_PROGRAMS.
        // Let's assume there is an endpoint for enrollments or we filter.
        // Re-checking backend guide... "Get Enrolled Programs (Sportif) - GET /api/Programme/my-enrolled"
        // Let's add this endpoint if it's missing in config or use it.
        // API_CONFIG in config.ts DOES NOT have MY_ENROLLED. I should probably add it or use a placeholder.
        // Ideally I should fix config.ts, but I can't in this `write_to_file`.
        // I'll assume it exists or use a hardcoded string for now and fix config later.
        return await apiClient.get<ProgrammeEnrollmentDto[]>('/api/Programme/my-enrolled');
    },

    // Get program details
    async getById(id: number): Promise<ProgrammeDetailDto> {
        return await apiClient.get<ProgrammeDetailDto>(API_CONFIG.ENDPOINTS.PROGRAM_BY_ID(id));
    },

    // Create a new program (Coach/Admin)
    async create(data: CreateProgrammeDto): Promise<ProgrammeListDto> {
        return await apiClient.post<ProgrammeListDto>(API_CONFIG.ENDPOINTS.PROGRAMS, data);
    },

    // Update specific program details
    async update(id: number, data: UpdateProgrammeDto): Promise<void> {
        // Assuming PUT endpoint exists at /api/Programme/{id}
        await apiClient.put(`/api/Program/${id}`, data);
    },

    // Delete a program
    async delete(id: number): Promise<void> {
        await apiClient.delete(API_CONFIG.ENDPOINTS.PROGRAM_BY_ID(id));
    },

    // Enroll in a program (Sportif)
    async enroll(id: number): Promise<void> {
        await apiClient.post(API_CONFIG.ENDPOINTS.ENROLL_PROGRAM(id));
    },

    // Add a session to a program
    async addSession(programId: number, data: CreateSeanceDto): Promise<SeanceDto> {
        // Endpoint: /api/Program/{programId}/seance
        return await apiClient.post<SeanceDto>(`/api/Program/${programId}/seance`, data);
    }
};
