// ============ Auth Types (matches YallaFit.DTOs.AuthDTOs) ============
export interface LoginRequest {
    Email: string;
    MotDePasse: string;
}

export interface RegisterRequest {
    NomComplet: string;
    Email: string;
    MotDePasse: string;
    Role: 'Coach' | 'Sportif';
}

export interface AuthResponse {
    Token: string;
    User: UserDto;
}

export interface UserDto {
    Id: number;
    NomComplet: string;
    Email: string;
    Role: string;
}

// ============ Programme Types (matches YallaFit.DTOs.ProgrammeDTOs) ============
export interface ProgrammeListDto {
    Id: number;
    Titre: string;
    DureeSemaines: number;
    CoachId: number;
    CoachName: string;
    SessionCount: number;
    IsPublic: boolean;
}

export interface ProgrammeDetailDto {
    Id: number;
    Titre: string;
    DureeSemaines: number;
    CoachId: number;
    CoachName: string;
    IsPublic: boolean;
    Seances: SeanceDto[];
}

export interface CreateProgrammeDto {
    Titre: string;
    DureeSemaines: number;
    IsPublic: boolean;
}

export interface UpdateProgrammeDto {
    Titre?: string;
    DureeSemaines?: number;
    IsPublic?: boolean;
}

export interface SeanceDto {
    Id: number;
    Nom: string;
    JourSemaine: number;
    Exercices: DetailSeanceDto[];
}

export interface CreateSeanceDto {
    Nom: string;
    JourSemaine: number;
    Exercices: CreateDetailSeanceDto[];
}

export interface DetailSeanceDto {
    ExerciceId: number;
    ExerciceNom: string;
    MuscleCible?: string;
    Series: number;
    Repetitions: number;
    PoidsConseille?: number;
}

export interface CreateDetailSeanceDto {
    ExerciceId: number;
    Series: number;
    Repetitions: number;
    PoidsConseille?: number;
}

// ============ Training Types (matches YallaFit.DTOs.TrainingDTOs) ============
export interface SaveTrainingSessionDto {
    ProgrammeId: number;
    SeanceId: number;
    DateCompleted: string;  // ISO date string
    DurationMinutes: number;
    Notes?: string;
    Exercises: TrainingExerciseDto[];
}

export interface TrainingExerciseDto {
    ExerciceId: number;
    OrderIndex: number;
    Sets: TrainingSetDto[];
}

export interface TrainingSetDto {
    SetNumber: number;
    Reps: number;
    WeightKg?: number;
    Completed: boolean;
    Notes?: string;
}

export interface TrainingSessionHistoryDto {
    Id: number;
    ProgrammeId: number;
    ProgrammeTitre: string;
    SeanceId: number;
    SeanceNom: string;
    DateCompleted: string;
    DurationMinutes: number;
    Notes?: string;
    ExerciseCount: number;
    TotalSets: number;
}

export interface TrainingSessionDetailDto {
    Id: number;
    ProgrammeId: number;
    ProgrammeTitre: string;
    SeanceId: number;
    SeanceNom: string;
    DateCompleted: string;
    DurationMinutes: number;
    Notes?: string;
    Exercises: TrainingExerciseDetailDto[];
}

export interface TrainingExerciseDetailDto {
    ExerciceId: number;
    ExerciceNom: string;
    MuscleCible?: string;
    OrderIndex: number;
    Sets: TrainingSetDetailDto[];
}

export interface TrainingSetDetailDto {
    SetNumber: number;
    Reps: number;
    WeightKg?: number;
    Completed: boolean;
    Notes?: string;
}

// ============ Nutrition Types (matches YallaFit.DTOs.NutritionDTOs) ============
export interface GenerateMealPlanRequest {
    SportifId: number;
    NumberOfMeals?: number;
    DietaryRestrictions?: string;
    TargetCalories?: number;
    TargetProtein?: number;
    TargetCarbs?: number;
    TargetFats?: number;
}

export interface MealDto {
    Meal: string;
    Time: string;
    Foods: FoodItemDto[];
    TotalMacros: MacroTotalsDto;
    Explanation?: string;
    NutritionalBenefits?: string;
}

export interface GenerateMealPlanResponse {
    PlanId: number;
    Meals: MealDto[];
    Message: string;
    OverallAnalysis?: string;
    PersonalizedAdvice?: string;
}

export interface FoodItemDto {
    Name: string;
    Quantity: string;
    Calories: number;
    Protein: number;
    Carbs: number;
    Fats: number;
}

export interface MacroTotalsDto {
    Calories: number;
    Protein: number;
    Carbs: number;
    Fats: number;
}

export interface CalculateMacrosRequest {
    Age: number;
    Gender: string;
    Weight: number;
    Height: number;
    Goal: string;
    ActivityLevel: string;
    TrainingDaysPerWeek: number;
}

export interface MacrosResponse {
    Calories: number;
    Protein: number;
    Carbs: number;
    Fats: number;
    Explanation: string;
}

export interface NutritionPlanSummaryDto {
    Id: number;
    DateGeneration: string;
    ObjectifCaloriqueJournalier: number;
    ObjectifProteinesG: number;
    ObjectifGlucidesG: number;
    ObjectifLipidesG: number;
    EstActif: boolean;
    MealCount: number;
}

// ============ Exercise Types ============
export interface ExerciceDto {
    Id: number;
    Nom: string;
    MuscleCible: string;
    Description?: string;
    VideoUrl?: string;
}

export interface CreateExerciceDto {
    Nom: string;
    MuscleCible: string;
    Description?: string;
    VideoUrl?: string;
}

// ============ User Types ============
export interface CreateUserDto {
    NomComplet: string;
    Email: string;
    MotDePasse: string;
    Role: 'Admin' | 'Coach' | 'Sportif';
}

export interface UpdateUserDto {
    NomComplet?: string;
    Email?: string;
    Role?: string;
}

// ============ Food Analysis Types ============
export interface FoodAnalysisResponse {
    Success: boolean;
    TotalCalories: number;
    TotalProtein: number;
    TotalCarbs: number;
    TotalFats: number;
    DetectedFoods: DetectedFoodItem[];
    Analysis?: string;
    Recommendations?: string;
}

export interface DetectedFoodItem {
    Name: string;
    Quantity: string;
    Calories: number;
    Protein: number;
    Carbs: number;
    Fats: number;
}

// ============ Biometric Types ============
export interface BiometricDataDto {
    Id: number;
    Poids?: number;
    Taille?: number;
    MasseGrassePercent?: number;
    TourTaille?: number;
    DateEnregistrement: string;
}

export interface CreateBiometricDto {
    Poids?: number;
    Taille?: number;
    MasseGrassePercent?: number;
    TourTaille?: number;
}

// ============ Dashboard Stats Types ============
export interface AdminStatsDto {
    // User metrics
    totalUsers: number;
    adminCount: number;
    coachCount: number;
    sportifCount: number;
    userGrowth: number;
    usersLast30Days: number;
    
    // Program metrics
    totalPrograms: number;
    publicPrograms: number;
    privatePrograms: number;
    activeEnrollments: number;
    programGrowth: number;
    programsLast30Days: number;
    
    // Session metrics
    totalTrainingSessions: number;
    completedSessions: number;
    completionRate: number;
    sessionGrowth: number;
    sessionsLast30Days: number;
    
    // Nutrition metrics
    totalNutritionPlans: number;
    activeNutritionPlans: number;
    nutritionGrowth: number;
    nutritionPlansLast30Days: number;
    
    // Content metrics
    totalExercises: number;
    totalAliments: number;
    totalPhotoAnalyses: number;
    photoAnalysesLast30Days: number;
    
    // Engagement
    engagementRate: number;
    activeUsersLast30Days: number;
    
    // Trends
    monthlyTrends: Array<{
        month: string;
        users: number;
        sessions: number;
        nutritionPlans: number;
    }>;
}

export interface RecentUserDto {
    id: number;
    email: string;
    nomComplet: string;
    role: string;
    dateCreation: string;
}

export interface TopProgramDto {
    id: number;
    titre: string;
    dureeSemaines: number;
    isPublic: boolean;
    coachName: string;
    enrollmentCount: number;
    sessionCount: number;
}

export interface CoachStatsDto {
    TotalAthletes: number;
    ActivePrograms: number;
    TotalSessions: number;
    AverageCompliance: number;
}

export interface SportifStatsDto {
    AssignedPrograms: number;
    CompletedSessions: number;
    TotalMinutes: number;
    CaloriesBurned: number;
    CurrentStreak: number;
}

// ============ Enrollment Types ============
export interface ProgrammeEnrollmentDto {
    EnrollmentId: number;
    EnrolledAt: string;
    Programme: ProgrammeListDto;
}
