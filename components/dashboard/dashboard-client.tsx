'use client';

import { useState } from 'react';
import { WorkoutForm } from '@/components/workout-form';
import { Workout, AITip } from '@/lib/types';
import { generateAITip } from '@/lib/ai-tips';
import { saveWorkouts, saveAITips } from '@/lib/storage';

interface DashboardClientProps {
    initialWorkouts: Workout[];
    initialAiTips: AITip[];
}

export function DashboardClient({
    initialWorkouts,
    initialAiTips
}: DashboardClientProps) {
    const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);
    const [aiTips, setAiTips] = useState<AITip[]>(initialAiTips);

    const handleAddWorkout = (workoutData: Omit<Workout, 'id' | 'date'>) => {
        const newWorkout: Workout = {
            ...workoutData,
            id: Date.now().toString(),
            date: new Date(),
        };

        // Generate AI tip with workout history for personalization
        const aiTip = generateAITip(newWorkout, workouts);

        // Update state
        setWorkouts(prev => [newWorkout, ...prev]);
        setAiTips(prev => [aiTip, ...prev]);

        // Save to localStorage
        saveWorkouts([newWorkout, ...workouts]);
        saveAITips([aiTip, ...aiTips]);

        // You could add a toast notification here
        console.log('Workout added successfully!');
    };

    return (
        <WorkoutForm onSubmit={handleAddWorkout} />
    );
} 