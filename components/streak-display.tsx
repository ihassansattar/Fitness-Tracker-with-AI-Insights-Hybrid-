'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Zap, Award, Target, Calendar } from 'lucide-react';
import { WorkoutStats } from '@/lib/types';

interface StreakDisplayProps {
    stats: WorkoutStats;
}

export function StreakDisplay({ stats }: StreakDisplayProps) {
    const { currentStreak, longestStreak, workoutsThisWeek } = stats;

    // Calculate streak fire level
    const getStreakLevel = (streak: number) => {
        if (streak >= 30) return { level: 'legendary', color: 'text-purple-600', bgColor: 'bg-purple-50', emoji: '🔥' };
        if (streak >= 14) return { level: 'expert', color: 'text-orange-600', bgColor: 'bg-orange-50', emoji: '⚡' };
        if (streak >= 7) return { level: 'advanced', color: 'text-red-600', bgColor: 'bg-red-50', emoji: '💪' };
        if (streak >= 3) return { level: 'building', color: 'text-yellow-600', bgColor: 'bg-yellow-50', emoji: '🌟' };
        if (streak >= 1) return { level: 'starter', color: 'text-green-600', bgColor: 'bg-green-50', emoji: '✨' };
        return { level: 'none', color: 'text-gray-600', bgColor: 'bg-gray-50', emoji: '💤' };
    };

    const getMotivationalMessage = (streak: number) => {
        if (streak === 0) return "Ready to start your streak?";
        if (streak === 1) return "Great start! Keep the momentum going!";
        if (streak < 3) return "Building consistency, one day at a time!";
        if (streak < 7) return "You're on fire! Keep it up!";
        if (streak < 14) return "Incredible dedication! You're building a habit!";
        if (streak < 30) return "You're unstoppable! This is amazing!";
        return "Legendary streak! You're a fitness champion! 🏆";
    };

    const getNextMilestone = (streak: number) => {
        if (streak < 3) return 3;
        if (streak < 7) return 7;
        if (streak < 14) return 14;
        if (streak < 30) return 30;
        if (streak < 50) return 50;
        if (streak < 100) return 100;
        return (Math.floor(streak / 100) + 1) * 100;
    };

    const streakLevel = getStreakLevel(currentStreak);
    const nextMilestone = getNextMilestone(currentStreak);
    const progressToNext = currentStreak > 0 ? ((currentStreak % nextMilestone) / nextMilestone) * 100 : 0;

    // Weekly progress (out of 7 days)
    const weeklyProgress = (workoutsThisWeek / 7) * 100;

    return (
        <div className="space-y-4">
            {/* Main Streak Card */}
            <Card className={`${streakLevel.bgColor} border-2 ${streakLevel.color.replace('text-', 'border-').replace('-600', '-200')} relative overflow-hidden`}>
                <div className="absolute top-0 right-0 p-4">
                    <div className="text-4xl opacity-20">{streakLevel.emoji}</div>
                </div>
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Zap className={`h-5 w-5 ${streakLevel.color}`} />
                            <CardTitle className={`text-lg ${streakLevel.color}`}>
                                Current Streak
                            </CardTitle>
                        </div>
                        <Badge className={`${streakLevel.color.replace('text-', 'bg-').replace('-600', '-100')} ${streakLevel.color} border-current`}>
                            {streakLevel.level}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        <div className="flex items-baseline gap-2">
                            <span className={`text-4xl font-bold ${streakLevel.color}`}>
                                {currentStreak}
                            </span>
                            <span className={`text-lg ${streakLevel.color} opacity-80`}>
                                {currentStreak === 1 ? 'day' : 'days'}
                            </span>
                        </div>

                        <p className={`text-sm ${streakLevel.color} opacity-90 font-medium`}>
                            {getMotivationalMessage(currentStreak)}
                        </p>

                        {currentStreak > 0 && nextMilestone > currentStreak && (
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className={`${streakLevel.color} opacity-80`}>
                                        Next milestone: {nextMilestone} days
                                    </span>
                                    <span className={`${streakLevel.color} opacity-80`}>
                                        {nextMilestone - currentStreak} to go
                                    </span>
                                </div>
                                <Progress
                                    value={progressToNext}
                                    className="h-2"
                                />
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
                {/* Personal Best */}
                <Card className="relative overflow-hidden">
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Personal Best</p>
                                <div className="flex items-baseline gap-1">
                                    <p className="text-2xl font-bold text-purple-600">
                                        {longestStreak}
                                    </p>
                                    <span className="text-sm text-muted-foreground">
                                        {longestStreak === 1 ? 'day' : 'days'}
                                    </span>
                                </div>
                            </div>
                            <div className="p-2 rounded-full bg-purple-50">
                                <Award className="h-5 w-5 text-purple-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Weekly Progress */}
                <Card className="relative overflow-hidden">
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">This Week</p>
                                <div className="flex items-baseline gap-1">
                                    <p className="text-2xl font-bold text-blue-600">
                                        {workoutsThisWeek}
                                    </p>
                                    <span className="text-sm text-muted-foreground">/7</span>
                                </div>
                                <Progress value={weeklyProgress} className="h-1" />
                            </div>
                            <div className="p-2 rounded-full bg-blue-50">
                                <Calendar className="h-5 w-5 text-blue-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Streak Tips */}
            {currentStreak === 0 && (
                <Card className="border-dashed border-2">
                    <CardContent className="p-4 text-center">
                        <Target className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground mb-2">
                            Start your first streak!
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Complete a workout today to begin building consistency
                        </p>
                    </CardContent>
                </Card>
            )}

            {currentStreak >= 1 && currentStreak < 3 && (
                <Card className="bg-blue-50 border-blue-200">
                    <CardContent className="p-4 text-center">
                        <div className="text-blue-600 text-2xl mb-2">🎯</div>
                        <p className="text-sm text-blue-800 font-medium mb-1">
                            You're building momentum!
                        </p>
                        <p className="text-xs text-blue-700">
                            Reach 3 days to establish a habit pattern
                        </p>
                    </CardContent>
                </Card>
            )}

            {currentStreak >= 7 && (
                <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-orange-200">
                    <CardContent className="p-4 text-center">
                        <div className="text-orange-600 text-2xl mb-2">🏆</div>
                        <p className="text-sm text-orange-800 font-medium mb-1">
                            Outstanding commitment!
                        </p>
                        <p className="text-xs text-orange-700">
                            You've proven that consistency creates results
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
} 