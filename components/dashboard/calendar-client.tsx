'use client';

import { useState } from 'react';
import { FitnessCalendar } from './calendar';
import { Workout } from '@/lib/types';
import { saveWorkouts, loadWorkouts } from '@/lib/storage';

interface CalendarClientProps {
    initialWorkouts: Workout[];
}

export function CalendarClient({ initialWorkouts }: CalendarClientProps) {
    const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);

    const handleWorkoutAdded = (workoutData: Omit<Workout, 'id' | 'date'>) => {
        const newWorkout: Workout = {
            ...workoutData,
            id: `workout-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            date: workoutData.date,
        };

        const updatedWorkouts = [...workouts, newWorkout];
        setWorkouts(updatedWorkouts);
        saveWorkouts(updatedWorkouts);

        console.log('New workout added:', newWorkout);
    };

    const handleWorkoutUpdated = (id: string, workoutUpdates: Partial<Workout>) => {
        const updatedWorkouts = workouts.map(workout =>
            workout.id === id ? { ...workout, ...workoutUpdates } : workout
        );

        setWorkouts(updatedWorkouts);
        saveWorkouts(updatedWorkouts);

        console.log('Workout updated:', id, workoutUpdates);
    };

    const handleWorkoutDeleted = (id: string) => {
        const updatedWorkouts = workouts.filter(workout => workout.id !== id);
        setWorkouts(updatedWorkouts);
        saveWorkouts(updatedWorkouts);

        console.log('Workout deleted:', id);
    };

    return (
        <FitnessCalendar
            workouts={workouts}
            onWorkoutAdded={handleWorkoutAdded}
            onWorkoutUpdated={handleWorkoutUpdated}
            onWorkoutDeleted={handleWorkoutDeleted}
        />
    );
} 