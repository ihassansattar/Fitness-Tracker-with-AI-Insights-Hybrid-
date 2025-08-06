'use client';

import { useState, useEffect } from 'react';
import { WorkoutForm } from '@/components/workout-form';
import { AITipDisplay } from '@/components/ai-tip-display';
import { WorkoutStatsCard } from '@/components/workout-stats';
import { RecentWorkouts } from '@/components/recent-workouts';
import { StreakDisplay } from '@/components/streak-display';
import { Button } from '@/components/ui/button';
import { Activity, History, LogOut } from 'lucide-react';
import { Workout, AITip } from '@/lib/types';
import { sampleWorkouts, sampleTips } from '@/lib/workout-data';
import { generateAITip } from '@/lib/ai-tips';
import { calculateWorkoutStats } from '@/lib/workout-utils';
import { saveWorkouts, loadWorkouts, saveAITips, loadAITips, initializeAppData } from '@/lib/storage';
import Link from 'next/link';

export default function DashboardPage() {
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [aiTips, setAiTips] = useState<AITip[]>([]);
    const [latestTip, setLatestTip] = useState<AITip | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Initialize with data from localStorage or sample data
    useEffect(() => {
        const { workouts: storedWorkouts, tips: storedTips } = initializeAppData();

        // If no stored data, use sample data
        if (storedWorkouts.length === 0) {
            setWorkouts(sampleWorkouts);
            setAiTips(sampleTips);
            // Save sample data to localStorage
            saveWorkouts(sampleWorkouts);
            saveAITips(sampleTips);
        } else {
            setWorkouts(storedWorkouts);
            setAiTips(storedTips);
        }

        // Set latest tip
        const allTips = storedTips.length > 0 ? storedTips : sampleTips;
        if (allTips.length > 0) {
            setLatestTip(allTips[allTips.length - 1]);
        }

        setIsLoading(false);
    }, []);

    // Save workouts to localStorage whenever workouts change
    useEffect(() => {
        if (!isLoading && workouts.length > 0) {
            saveWorkouts(workouts);
        }
    }, [workouts, isLoading]);

    // Save AI tips to localStorage whenever tips change
    useEffect(() => {
        if (!isLoading && aiTips.length > 0) {
            saveAITips(aiTips);
        }
    }, [aiTips, isLoading]);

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
        setLatestTip(aiTip);
    };

    const handleLogout = () => {
        // Clear authentication cookie
        document.cookie = 'demo-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';

        // Redirect to home page
        window.location.href = '/';
    };

    const stats = calculateWorkoutStats(workouts);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
                <div className="text-center">
                    <Activity className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">Loading your fitness data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-2">
                            <Activity className="h-8 w-8 text-primary" />
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                FitTracker
                            </h1>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" asChild>
                                <Link href="/dashboard/history">
                                    <History className="h-4 w-4 mr-2" />
                                    View History
                                </Link>
                            </Button>
                            <Button variant="outline" onClick={handleLogout}>
                                <LogOut className="h-4 w-4 mr-2" />
                                Sign Out
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="space-y-8">
                    {/* Welcome Section */}
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                            Welcome back! 👋
                        </h2>
                        <p className="mt-4 text-lg text-gray-600">
                            Ready to crush your fitness goals today?
                        </p>
                    </div>

                    {/* Stats Overview */}
                    <WorkoutStatsCard stats={stats} />

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Workout Form */}
                        <div className="lg:col-span-2">
                            <WorkoutForm onSubmit={handleAddWorkout} />
                        </div>

                        {/* Right Sidebar - AI Tips and Streak */}
                        <div className="space-y-6">
                            <AITipDisplay tip={latestTip} />
                            <StreakDisplay stats={stats} />
                        </div>
                    </div>

                    {/* Recent Workouts */}
                    <RecentWorkouts workouts={workouts} limit={5} />
                </div>
            </main>
        </div>
    );
} 