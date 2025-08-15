'use client';

import { useState } from 'react';
import { WorkoutForm } from '@/components/workout-form';
import { Workout, AITip } from '@/lib/types';
import { generateAITip } from '@/lib/ai-tips';
import { saveWorkouts, saveAITips } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';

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
    const { toast } = useToast();

    const handleAddWorkout = (workoutData: Omit<Workout, 'id'>) => {
        const newWorkout: Workout = {
            ...workoutData,
            id: Date.now().toString(),
        };

        // Generate AI tip with workout history for personalization
        const aiTip = generateAITip(newWorkout, workouts);

        // Update state
        setWorkouts(prev => [newWorkout, ...prev]);
        setAiTips(prev => [aiTip, ...prev]);

        // Save to localStorage
        saveWorkouts([newWorkout, ...workouts]);
        saveAITips([aiTip, ...aiTips]);

        // Toast confirmation
        toast({
            title: 'Workout added',
            description: aiTip.tip,
        });
    };

    return (
        <WorkoutForm onSubmit={handleAddWorkout} />
    );
} 