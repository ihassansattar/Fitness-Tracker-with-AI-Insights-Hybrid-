'use client';

import { useState, useEffect } from 'react';
import { WorkoutChart } from '@/components/workout-chart';
import { WorkoutTable } from '@/components/workout-table';
import { WorkoutStatsCard } from '@/components/workout-stats';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Activity } from 'lucide-react';
import { Workout } from '@/lib/types';
import { sampleWorkouts } from '@/lib/workout-data';
import { calculateWorkoutStats } from '@/lib/workout-utils';
import { loadWorkouts, saveWorkouts } from '@/lib/storage';
import Link from 'next/link';

export default function HistoryPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize with data from localStorage or sample data
  useEffect(() => {
    const storedWorkouts = loadWorkouts();

    // If no stored data, use sample data
    if (storedWorkouts.length === 0) {
      setWorkouts(sampleWorkouts);
      // Save sample data to localStorage
      saveWorkouts(sampleWorkouts);
    } else {
      setWorkouts(storedWorkouts);
    }

    setIsLoading(false);
  }, []);

  const stats = calculateWorkoutStats(workouts);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <Activity className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your workout history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Link>
              </Button>
              <div className="flex items-center gap-2">
                <Activity className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Workout History
                </h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Page Header */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Your Fitness Progress
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Detailed analysis of your workout history and performance trends
            </p>
          </div>

          {/* Stats Overview */}
          <WorkoutStatsCard stats={stats} />

          {/* Charts */}
          <WorkoutChart workouts={workouts} />

          {/* Workout Table */}
          <WorkoutTable workouts={workouts} />
        </div>
      </main>
    </div>
  );
}