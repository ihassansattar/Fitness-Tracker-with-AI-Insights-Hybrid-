'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { WorkoutChart } from '@/components/workout-chart';
import { WorkoutTable } from '@/components/workout-table';
import { Workout, WorkoutStats } from '@/lib/types';
import { sampleWorkouts } from '@/lib/workout-data';
import { calculateWorkoutStats } from '@/lib/workout-utils';
import { loadWorkouts, initializeAppData } from '@/lib/storage';
import { BarChart3, TrendingUp, Calendar, Target } from 'lucide-react';

export default function AnalyticsPage() {
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const { workouts: storedWorkouts } = initializeAppData();

        if (storedWorkouts.length === 0) {
            setWorkouts(sampleWorkouts);
        } else {
            setWorkouts(storedWorkouts);
        }

        setIsLoading(false);
    }, []);

    const stats = calculateWorkoutStats(workouts);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading analytics...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
                <p className="text-gray-600 mt-2">
                    Detailed insights into your fitness journey
                </p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Workouts</CardTitle>
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalWorkouts}</div>
                        <p className="text-xs text-muted-foreground">
                            +{Math.round((stats.totalWorkouts / 30) * 100)}% from last month
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Average Duration</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.averageDuration}min</div>
                        <p className="text-xs text-muted-foreground">
                            {stats.averageDuration > 45 ? 'Great consistency!' : 'Keep pushing!'}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.currentStreak} days</div>
                        <p className="text-xs text-muted-foreground">
                            {stats.currentStreak > 7 ? 'Amazing streak!' : 'Build momentum!'}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Favorite Type</CardTitle>
                        <Target className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.mostCommonType || 'None'}</div>
                        <p className="text-xs text-muted-foreground">
                            {stats.mostCommonType && stats.workoutTypeCounts[stats.mostCommonType]
                                ? `${stats.workoutTypeCounts[stats.mostCommonType]} workouts`
                                : 'No workouts yet'
                            }
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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

                <Card>
                    <CardHeader>
                        <CardTitle>Workout Types Distribution</CardTitle>
                        <CardDescription>
                            Breakdown of your workout types
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {Object.keys(stats.workoutTypeCounts).length > 0 ? (
                                Object.entries(stats.workoutTypeCounts).map(([type, count]) => (
                                    <div key={type} className="flex items-center justify-between">
                                        <span className="text-sm font-medium capitalize">{type}</span>
                                        <div className="flex items-center gap-2">
                                            <div className="w-32 bg-gray-200 rounded-full h-2">
                                                <div
                                                    className="bg-primary h-2 rounded-full"
                                                    style={{
                                                        width: `${(count / stats.totalWorkouts) * 100}%`
                                                    }}
                                                />
                                            </div>
                                            <span className="text-sm text-muted-foreground w-8 text-right">
                                                {count}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8 text-muted-foreground">
                                    <p>No workout data available</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Workout History Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Workouts</CardTitle>
                    <CardDescription>
                        Detailed view of your recent workout sessions
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <WorkoutTable workouts={workouts} />
                </CardContent>
            </Card>
        </div>
    );
} 