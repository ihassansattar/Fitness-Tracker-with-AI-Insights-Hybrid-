export type WorkoutType =
  | 'run'
  | 'pushups'
  | 'yoga'
  | 'cycling'
  | 'weightlifting'
  | 'swimming'
  | 'hiking'
  | 'dancing'
  | 'basketball'
  | 'soccer'
  | 'tennis'
  | 'rowing'
  | 'pilates'
  | 'boxing'
  | 'crossfit';

export interface WorkoutDetails {
  // For strength training
  sets?: number;
  reps?: number;
  weight?: number; // in lbs or kg

  // For cardio
  distance?: number; // in miles or km
  pace?: string; // e.g., "8:30/mile"

  // For all workouts
  heartRateAvg?: number;
  heartRateMax?: number;
  perceivedExertion?: number; // 1-10 scale
}

export interface Workout {
  id: string;
  type: WorkoutType;
  duration: number; // in minutes
  intensity: 'low' | 'medium' | 'high';
  calories?: number;
  notes?: string;
  date: Date;
  details?: WorkoutDetails;
  assignedTo?: string;
  priority?: 'low' | 'medium' | 'high';
  status?: 'planned' | 'in-progress' | 'completed';
}

export interface AITip {
  id: string;
  workoutId: string;
  tip: string;
  category: 'hydration' | 'recovery' | 'form' | 'nutrition' | 'motivation' | 'safety' | 'progress';
  createdAt: Date;
}

export interface WorkoutStats {
  totalWorkouts: number;
  totalDuration: number;
  totalCalories: number;
  favoriteType: string;
  averageIntensity: string;
  currentStreak: number;
  longestStreak: number;
  workoutsThisWeek: number;
  workoutsThisMonth: number;
  mostCommonType: string;
  workoutTypeCounts: Record<string, number>;
  averageDuration: number;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  type: 'weekly_workouts' | 'monthly_duration' | 'calories_burned' | 'streak' | 'weight_loss' | 'distance';
  target: number;
  current: number;
  unit: string;
  deadline?: Date;
  completed: boolean;
  createdAt: Date;
}

export interface PersonalRecord {
  id: string;
  workoutType: WorkoutType;
  recordType: 'max_weight' | 'best_time' | 'longest_distance' | 'most_reps' | 'highest_calories';
  value: number;
  unit: string;
  achievedAt: Date;
  workoutId: string;
}