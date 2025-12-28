export const API_CONFIG = {
    BASE_URL: 'http://localhost:5025',
    TIMEOUT: 30000,
    ENDPOINTS: {
        // Auth
        LOGIN: '/api/Auth/login',
        REGISTER: '/api/Auth/register',

        // Users
        USERS: '/api/User',
        USER_BY_ID: (id: number) => `/api/User/${id}`,
        USER_STATS: '/api/User/stats',

        // Programs
        PROGRAMS: '/api/Program',
        PROGRAM_BY_ID: (id: number) => `/api/Program/${id}`,
        MY_PROGRAMS: '/api/Program/my-programs',
        MY_ENROLLED: '/api/Program/my-enrolled',
        PUBLIC_PROGRAMS: '/api/Program/public',
        ENROLL_PROGRAM: (id: number) => `/api/Program/${id}/enroll`,

        // Sessions
        SESSIONS: '/api/Session',
        SESSION_BY_ID: (id: number) => `/api/Session/${id}`,
        PROGRAM_SESSIONS: (programId: number) => `/api/Session/program/${programId}`,

        // Exercises
        EXERCISES: '/api/Exercise',
        EXERCISE_BY_ID: (id: number) => `/api/Exercise/${id}`,

        // Training
        TRAINING_SESSIONS: '/api/TrainingSession',
        START_SESSION: '/api/TrainingSession/start',
        COMPLETE_SESSION: (id: number) => `/api/TrainingSession/${id}/complete`,
        MY_TRAINING_HISTORY: '/api/TrainingSession/history',
        TRAINING_STATS: '/api/TrainingSession/stats',

        // Nutrition
        GENERATE_PLAN: '/api/Nutrition/generate-plan',
        NUTRITION_PLANS: '/api/Nutrition/plans',
        PLAN_BY_ID: (id: number) => `/api/Nutrition/plan/${id}`,
        ANALYZE_PHOTO: '/api/Nutrition/analyze-photo',
        ANALYSES_HISTORY: '/api/Nutrition/analyses',
        ANALYSIS_BY_ID: (id: number) => `/api/Nutrition/analysis/${id}`,
        DAILY_TRACKING: '/api/Nutrition/daily-tracking',

        // Biometrics
        BIOMETRICS: '/api/Biometric',
        BIOMETRIC_HISTORY: '/api/Biometric/history',

        // Coach
        COACH_ATHLETES: '/api/Coach/athletes',
        COACH_STATS: '/api/Coach/stats',
        ASSIGN_PROGRAM: '/api/Coach/assign-program',

        // Admin
        ADMIN_STATS: '/api/Admin/stats',
        ADMIN_USERS: '/api/Admin/users',
        ADMIN_RECENT_USERS: '/api/Admin/recent-users',
        ADMIN_TOP_PROGRAMS: '/api/Admin/top-programs',
    },
};
