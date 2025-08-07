'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { WorkoutStats } from '@/lib/types';
import { TrendingUp, Calendar, Target, Zap } from 'lucide-react';

interface QuickStatsProps {
    stats: WorkoutStats;
}

export function QuickStats({ stats }: QuickStatsProps) {
    const quickStats = [
        {
            title: 'This Week',
            value: stats.workoutsThisWeek,
            unit: 'workouts',
            icon: Calendar,
            color: 'text-blue-600',
            bgColor: 'bg-blue-50 dark:bg-blue-900/20',
        },
        {
            title: 'Current Streak',
            value: stats.currentStreak,
            unit: 'days',
            icon: TrendingUp,
            color: 'text-green-600',
            bgColor: 'bg-green-50 dark:bg-green-900/20',
        },
        {
            title: 'Avg Duration',
            value: stats.averageDuration,
            unit: 'min',
            icon: Target,
            color: 'text-purple-600',
            bgColor: 'bg-purple-50 dark:bg-purple-900/20',
        },
        {
            title: 'Total Workouts',
            value: stats.totalWorkouts,
            unit: 'total',
            icon: Zap,
            color: 'text-orange-600',
            bgColor: 'bg-orange-50 dark:bg-orange-900/20',
        },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {quickStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">
                                        {stat.title}
                                    </p>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-2xl font-bold">
                                            {stat.value}
                                        </span>
                                        <span className="text-sm text-muted-foreground">
                                            {stat.unit}
                                        </span>
                                    </div>
                                </div>
                                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                                    <Icon className={`h-5 w-5 ${stat.color}`} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
} 