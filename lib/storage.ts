import { Workout, AITip } from './types';

const STORAGE_KEYS = {
    WORKOUTS: 'fittracker_workouts',
    AI_TIPS: 'fittracker_ai_tips',
    USER_PREFERENCES: 'fittracker_preferences',
} as const;

export interface UserPreferences {
    theme: 'light' | 'dark';
    defaultIntensity: 'low' | 'medium' | 'high';
    showCalories: boolean;
    reminderEnabled: boolean;
}

const defaultPreferences: UserPreferences = {
    theme: 'light',
    defaultIntensity: 'medium',
    showCalories: true,
    reminderEnabled: false,
};

// Helper function to safely parse JSON
function safeJSONParse<T>(str: string | null, fallback: T): T {
    if (!str) return fallback;
    try {
        const parsed = JSON.parse(str);
        // Revive Date objects
        if (Array.isArray(parsed)) {
            return parsed.map(item => ({
                ...item,
                date: item.date ? new Date(item.date) : new Date(),
                createdAt: item.createdAt ? new Date(item.createdAt) : new Date(),
            })) as T;
        }
        return parsed;
    } catch {
        return fallback;
    }
}

// Workout storage functions
export function saveWorkouts(workouts: Workout[]): void {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(workouts));
    }
}

export function loadWorkouts(): Workout[] {
    if (typeof window === 'undefined') return [];

    const stored = localStorage.getItem(STORAGE_KEYS.WORKOUTS);
    return safeJSONParse(stored, []);
}

// AI Tips storage functions
export function saveAITips(tips: AITip[]): void {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.AI_TIPS, JSON.stringify(tips));
    }
}

export function loadAITips(): AITip[] {
    if (typeof window === 'undefined') return [];

    const stored = localStorage.getItem(STORAGE_KEYS.AI_TIPS);
    return safeJSONParse(stored, []);
}

// User preferences storage functions
export function saveUserPreferences(preferences: UserPreferences): void {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(preferences));
    }
}

export function loadUserPreferences(): UserPreferences {
    if (typeof window === 'undefined') return defaultPreferences;

    const stored = localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
    return safeJSONParse(stored, defaultPreferences);
}

// Initialize data with sample data if no existing data
export function initializeAppData(): { workouts: Workout[], tips: AITip[] } {
    const existingWorkouts = loadWorkouts();
    const existingTips = loadAITips();

    // If no existing data, return empty arrays (we'll load sample data in the app)
    return {
        workouts: existingWorkouts,
        tips: existingTips,
    };
}

// Clear all data (useful for reset functionality)
export function clearAllData(): void {
    if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEYS.WORKOUTS);
        localStorage.removeItem(STORAGE_KEYS.AI_TIPS);
    }
} 