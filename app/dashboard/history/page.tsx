'use client';

import { useState, useEffect } from 'react';
import { WorkoutTable } from '@/components/workout-table';
import { WorkoutChart } from '@/components/workout-chart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, ArrowLeft, Calendar, TrendingUp } from 'lucide-react';
import { Workout } from '@/lib/types';
import { sampleWorkouts } from '@/lib/workout-data';
import { loadWorkouts, saveWorkouts } from '@/lib/storage';
import Link from 'next/link';

export default function HistoryPage() {
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Load workouts from localStorage or use sample data
        const storedWorkouts = loadWorkouts();
        if (storedWorkouts.length === 0) {
            setWorkouts(sampleWorkouts);
            saveWorkouts(sampleWorkouts);
        } else {
            setWorkouts(storedWorkouts);
        }
        setIsLoading(false);
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-orange-50 flex items-center justify-center">
                <div className="text-center">
                    <Activity className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">Loading workout history...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-orange-50">
            <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-2">
                            <Activity className="h-8 w-8 text-primary" />
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
                                FitTracker
                            </h1>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" asChild>
                                <Link href="/dashboard">
                                    <ArrowLeft className="h-4 w-4 mr-2" />
                                    Back to Dashboard
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="space-y-8">
                    {/* Header */}
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                            Workout History
                        </h2>
                        <p className="mt-4 text-lg text-gray-600">
                            Track your progress and analyze your fitness journey
                        </p>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Workouts</CardTitle>
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{workouts.length}</div>
                                <p className="text-xs text-muted-foreground">
                                    All time workouts logged
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">This Month</CardTitle>
                                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {workouts.filter(w => {
                                        const workoutDate = new Date(w.date);
                                        const now = new Date();
                                        return workoutDate.getMonth() === now.getMonth() &&
                                            workoutDate.getFullYear() === now.getFullYear();
                                    }).length}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Workouts this month
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Average Duration</CardTitle>
                                <Activity className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {Math.round(workouts.reduce((acc, w) => acc + (w.duration || 0), 0) / workouts.length)} min
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Average per workout
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Chart */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Workout Activity</CardTitle>
                            <CardDescription>
                                Your workout frequency over the last 30 days
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <WorkoutChart workouts={workouts} />
                        </CardContent>
                    </Card>

                    {/* Workout Table */}
                    <Card>
                        <CardHeader>
                            <CardTitle>All Workouts</CardTitle>
                            <CardDescription>
                                Complete history of your logged workouts
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <WorkoutTable workouts={workouts} />
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
} 