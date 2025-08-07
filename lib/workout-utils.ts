import { Workout, WorkoutStats, WorkoutType } from './types';
import { format, isThisWeek, isThisMonth, differenceInDays, isSameDay } from 'date-fns';

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
}

export function getWorkoutIcon(type: WorkoutType): string {
  const icons: Record<WorkoutType, string> = {
    run: '🏃‍♂️',
    pushups: '💪',
    yoga: '🧘‍♀️',
    cycling: '🚴‍♂️',
    weightlifting: '🏋️‍♂️',
    swimming: '🏊‍♂️',
    hiking: '🥾',
    dancing: '💃',
    basketball: '🏀',
    soccer: '⚽',
    tennis: '🎾',
    rowing: '🚣‍♂️',
    pilates: '🤸‍♀️',
    boxing: '🥊',
    crossfit: '💥',
  };
  return icons[type] || '🏃‍♂️';
}

export function getWorkoutTypeLabel(type: WorkoutType): string {
  const labels: Record<WorkoutType, string> = {
    run: 'Running',
    pushups: 'Push-ups',
    yoga: 'Yoga',
    cycling: 'Cycling',
    weightlifting: 'Weightlifting',
    swimming: 'Swimming',
    hiking: 'Hiking',
    dancing: 'Dancing',
    basketball: 'Basketball',
    soccer: 'Soccer',
    tennis: 'Tennis',
    rowing: 'Rowing',
    pilates: 'Pilates',
    boxing: 'Boxing',
    crossfit: 'CrossFit',
  };
  return labels[type] || type.charAt(0).toUpperCase() + type.slice(1);
}

export function calculateCurrentStreak(workouts: Workout[]): number {
  if (workouts.length === 0) return 0;

  const sortedWorkouts = workouts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  let streak = 0;
  const today = new Date();
  let checkDate = today;

  // Check if there's a workout today or yesterday (to account for checking at different times)
  const hasRecentWorkout = sortedWorkouts.some(workout => {
    const workoutDate = new Date(workout.date);
    return differenceInDays(today, workoutDate) <= 1;
  });

  if (!hasRecentWorkout) return 0;

  // Calculate consecutive days with workouts
  for (let i = 0; i < 30; i++) { // Check last 30 days
    const hasWorkoutOnDate = sortedWorkouts.some(workout =>
      isSameDay(new Date(workout.date), checkDate)
    );

    if (hasWorkoutOnDate) {
      streak++;
    } else if (streak > 0) {
      break; // Streak is broken
    }

    checkDate = new Date(checkDate);
    checkDate.setDate(checkDate.getDate() - 1);
  }

  return streak;
}

export function calculateLongestStreak(workouts: Workout[]): number {
  if (workouts.length === 0) return 0;

  const sortedWorkouts = workouts
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Get unique workout dates
  const workoutDates = Array.from(new Set(
    sortedWorkouts.map(w => format(new Date(w.date), 'yyyy-MM-dd'))
  )).map(dateStr => new Date(dateStr));

  let longestStreak = 0;
  let currentStreak = 1;

  for (let i = 1; i < workoutDates.length; i++) {
    const currentDate = workoutDates[i];
    const previousDate = workoutDates[i - 1];
    const daysDifference = differenceInDays(currentDate, previousDate);

    if (daysDifference === 1) {
      currentStreak++;
    } else {
      longestStreak = Math.max(longestStreak, currentStreak);
      currentStreak = 1;
    }
  }

  return Math.max(longestStreak, currentStreak);
}

export function calculateWorkoutStats(workouts: Workout[]): WorkoutStats {
  if (workouts.length === 0) {
    return {
      totalWorkouts: 0,
      totalDuration: 0,
      totalCalories: 0,
      favoriteType: 'None',
      averageIntensity: 'None',
      currentStreak: 0,
      longestStreak: 0,
      workoutsThisWeek: 0,
      workoutsThisMonth: 0,
      mostCommonType: 'None',
      workoutTypeCounts: {},
      averageDuration: 0,
    };
  }

  const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
  const totalCalories = workouts.reduce((sum, w) => sum + (w.calories || 0), 0);

  // Calculate workout type counts and most common type
  const workoutTypeCounts = workouts.reduce((acc, workout) => {
    const typeLabel = getWorkoutTypeLabel(workout.type);
    acc[typeLabel] = (acc[typeLabel] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const mostCommonType = Object.entries(workoutTypeCounts).reduce((a, b) =>
    workoutTypeCounts[a[0]] > workoutTypeCounts[b[0]] ? a : b
  )[0];

  // Calculate favorite workout type (keeping for backward compatibility)
  const typeCounts = workouts.reduce((acc, workout) => {
    acc[workout.type] = (acc[workout.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const favoriteType = Object.entries(typeCounts).reduce((a, b) =>
    typeCounts[a[0]] > typeCounts[b[0]] ? a : b
  )[0];

  // Calculate average intensity
  const intensityValues = { low: 1, medium: 2, high: 3 };
  const avgIntensityValue = workouts.reduce((sum, w) =>
    sum + intensityValues[w.intensity], 0
  ) / workouts.length;

  const averageIntensity = avgIntensityValue < 1.5 ? 'Low' :
    avgIntensityValue < 2.5 ? 'Medium' : 'High';

  // Calculate streaks
  const currentStreak = calculateCurrentStreak(workouts);
  const longestStreak = calculateLongestStreak(workouts);

  // Calculate weekly and monthly counts
  const workoutsThisWeek = workouts.filter(w => isThisWeek(new Date(w.date))).length;
  const workoutsThisMonth = workouts.filter(w => isThisMonth(new Date(w.date))).length;

  // Calculate average duration
  const averageDuration = Math.round(totalDuration / workouts.length);

  return {
    totalWorkouts: workouts.length,
    totalDuration,
    totalCalories,
    favoriteType: getWorkoutTypeLabel(favoriteType as WorkoutType),
    averageIntensity,
    currentStreak,
    longestStreak,
    workoutsThisWeek,
    workoutsThisMonth,
    mostCommonType,
    workoutTypeCounts,
    averageDuration,
  };
}

export function getWorkoutCategory(type: WorkoutType): 'cardio' | 'strength' | 'flexibility' | 'sports' | 'mixed' {
  const categories: Record<WorkoutType, 'cardio' | 'strength' | 'flexibility' | 'sports' | 'mixed'> = {
    run: 'cardio',
    cycling: 'cardio',
    swimming: 'cardio',
    rowing: 'cardio',
    hiking: 'cardio',

    weightlifting: 'strength',
    pushups: 'strength',
    boxing: 'strength',

    yoga: 'flexibility',
    pilates: 'flexibility',

    basketball: 'sports',
    soccer: 'sports',
    tennis: 'sports',

    dancing: 'mixed',
    crossfit: 'mixed',
  };
  return categories[type] || 'mixed';
}

export function estimateCaloriesBurned(type: WorkoutType, duration: number, intensity: 'low' | 'medium' | 'high'): number {
  // Base calories per minute for different workout types (for average 150lb person)
  const baseCalories: Record<WorkoutType, number> = {
    run: 12,
    cycling: 8,
    swimming: 11,
    rowing: 10,
    hiking: 6,
    weightlifting: 6,
    pushups: 8,
    boxing: 12,
    yoga: 3,
    pilates: 4,
    basketball: 8,
    soccer: 9,
    tennis: 7,
    dancing: 5,
    crossfit: 13,
  };

  const intensityMultiplier = {
    low: 0.7,
    medium: 1.0,
    high: 1.4,
  };

  return Math.round(baseCalories[type] * duration * intensityMultiplier[intensity]);
}