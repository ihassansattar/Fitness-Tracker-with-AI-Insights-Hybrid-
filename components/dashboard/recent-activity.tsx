'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Workout } from '@/lib/types';
import { format } from 'date-fns';
import { getWorkoutIcon, getWorkoutTypeLabel } from '@/lib/workout-utils';
import { Clock, Flame } from 'lucide-react';

interface RecentActivityProps {
    workouts: Workout[];
    limit?: number;
}

export function RecentActivity({ workouts, limit = 5 }: RecentActivityProps) {
    const recentWorkouts = workouts.slice(0, limit);

    const getIntensityColor = (intensity: string) => {
        switch (intensity) {
            case 'high': return 'bg-red-100 text-red-800';
            case 'medium': return 'bg-amber-100 text-amber-800';
            case 'low': return 'bg-orange-100 text-orange-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    if (recentWorkouts.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Your latest workout sessions</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-8 text-muted-foreground">
                        <p>No recent workouts</p>
                        <p className="text-sm">Start your fitness journey today!</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest workout sessions</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {recentWorkouts.map((workout) => (
                        <div key={workout.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center text-white text-lg">
                                    {getWorkoutIcon(workout.type)}
                                </div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">
                                            {getWorkoutTypeLabel(workout.type)}
                                        </p>
                                        <div className="flex items-center space-x-2 mt-1">
                                            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                                <Clock className="h-3 w-3" />
                                                <span>{workout.duration}min</span>
                                            </div>
                                            {workout.calories && (
                                                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                                    <Flame className="h-3 w-3" />
                                                    <span>{workout.calories} cal</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end space-y-1">
                                        <Badge
                                            variant="secondary"
                                            className={`text-xs ${getIntensityColor(workout.intensity)}`}
                                        >
                                            {workout.intensity}
                                        </Badge>
                                        <p className="text-xs text-muted-foreground">
                                            {format(new Date(workout.date), 'MMM d')}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
} 