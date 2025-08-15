'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Calendar } from 'lucide-react';
import { Workout } from '@/lib/types';
import { getWorkoutIcon, formatDuration } from '@/lib/workout-utils';
import Link from 'next/link';

interface RecentWorkoutsProps {
  workouts: Workout[];
  limit?: number;
}

export function RecentWorkouts({ workouts, limit = 5 }: RecentWorkoutsProps) {
  const recentWorkouts = workouts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);

  const getIntensityColor = (intensity: Workout['intensity']) => {
    const colors = {
      low: 'bg-orange-100 text-orange-800',
      medium: 'bg-amber-100 text-amber-800',
      high: 'bg-red-100 text-red-800',
    } as const;
    return colors[intensity];
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Recent Workouts
        </CardTitle>
        {workouts.length > limit && (
          <Button variant="outline" size="sm" asChild>
            <Link href="/history">View All</Link>
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {recentWorkouts.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Calendar className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No workouts logged yet</p>
            <p className="text-sm">Start your fitness journey today!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentWorkouts.map((workout) => (
              <div
                key={workout.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">
                    {getWorkoutIcon(workout.type)}
                  </div>
                  <div>
                    <h4 className="font-medium capitalize">
                      {workout.type}
                    </h4>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{formatDuration(workout.duration)}</span>
                      <span>•</span>
                      <span>{new Date(workout.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getIntensityColor(workout.intensity)}>
                    {workout.intensity.charAt(0).toUpperCase() + workout.intensity.slice(1)}
                  </Badge>
                  {workout.calories && (
                    <Badge variant="outline">
                      {workout.calories} cal
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}