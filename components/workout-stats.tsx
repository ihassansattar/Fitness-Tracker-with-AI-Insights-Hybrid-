'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, Calendar, Flame, Heart, TrendingUp, Zap, Target, Award } from 'lucide-react';
import { WorkoutStats } from '@/lib/types';
import { formatDuration } from '@/lib/workout-utils';

interface WorkoutStatsProps {
  stats: WorkoutStats;
}

export function WorkoutStatsCard({ stats }: WorkoutStatsProps) {
  const statItems = [
    {
      title: 'Total Workouts',
      value: stats.totalWorkouts,
      icon: Calendar,
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      suffix: '',
      description: 'All time',
    },
    {
      title: 'Total Duration',
      value: formatDuration(stats.totalDuration),
      icon: Activity,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      suffix: '',
      description: 'Time exercised',
    },
    {
      title: 'Calories Burned',
      value: stats.totalCalories.toLocaleString(),
      icon: Flame,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      suffix: 'cal',
      description: 'Total burned',
    },
    {
      title: 'Current Streak',
      value: stats.currentStreak,
      icon: Zap,
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      suffix: stats.currentStreak === 1 ? 'day' : 'days',
      description: 'Keep it up!',
    },
    {
      title: 'Longest Streak',
      value: stats.longestStreak,
      icon: Award,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      suffix: stats.longestStreak === 1 ? 'day' : 'days',
      description: 'Personal best',
    },
    {
      title: 'This Week',
      value: stats.workoutsThisWeek,
      icon: Target,
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      suffix: stats.workoutsThisWeek === 1 ? 'workout' : 'workouts',
      description: 'Weekly progress',
    },
    {
      title: 'This Month',
      value: stats.workoutsThisMonth,
      icon: TrendingUp,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      suffix: stats.workoutsThisMonth === 1 ? 'workout' : 'workouts',
      description: 'Monthly progress',
    },
    {
      title: 'Favorite Type',
      value: stats.favoriteType,
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      suffix: '',
      description: 'Most frequent',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {statItems.map((item) => (
          <Card key={item.title} className="relative overflow-hidden hover:shadow-md transition-shadow">
            <CardContent className="p-4 lg:p-5">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    {item.title}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <p className="text-lg sm:text-xl font-bold">
                      {item.value}
                    </p>
                    {item.suffix && (
                      <span className="text-sm text-muted-foreground">
                        {item.suffix}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <div className={`p-2 rounded-full ${item.bgColor}`}>
                  <item.icon className={`h-5 w-5 ${item.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick insights */}
      {stats.totalWorkouts > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="border-l-4 border-l-rose-500">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-rose-600">
                  {Math.round(stats.totalDuration / stats.totalWorkouts)}
                </p>
                <p className="text-sm text-muted-foreground">
                  Average minutes per workout
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-orange-600">
                  {stats.totalCalories > 0 ? Math.round(stats.totalCalories / stats.totalWorkouts) : 0}
                </p>
                <p className="text-sm text-muted-foreground">
                  Average calories per workout
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-amber-500">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-amber-600">
                  {stats.workoutsThisWeek > 0 ? (stats.workoutsThisWeek / 7 * 100).toFixed(0) : 0}%
                </p>
                <p className="text-sm text-muted-foreground">
                  Weekly consistency
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}