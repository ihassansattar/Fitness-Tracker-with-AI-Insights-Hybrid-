import { WorkoutForm } from '@/components/workout-form';
import { AITipDisplay } from '@/components/ai-tip-display';
import { WorkoutStatsCard } from '@/components/workout-stats';
import { StreakDisplay } from '@/components/streak-display';
import { CalendarClient, QuickStats, RecentActivity, DashboardClient } from '@/components/dashboard';
import { sampleWorkouts, sampleTips } from '@/lib/workout-data';
import { calculateWorkoutStats } from '@/lib/workout-utils';

export default function DashboardPage() {
    // For now, using sample data. In a real app, this would come from a database
    const workouts = sampleWorkouts;
    const aiTips = sampleTips;
    const latestTip = aiTips.length > 0 ? aiTips[aiTips.length - 1] : null;
    const stats = calculateWorkoutStats(workouts);

    return (
        <div className="space-y-8">
            {/* Detailed Stats */}
            <div className="bg-white rounded-xl border shadow-sm">
                <div className="p-6 border-b">
                    <h2 className="text-lg font-semibold">Fitness Overview</h2>
                    <p className="text-sm text-muted-foreground">
                        Your comprehensive fitness statistics
                    </p>
                </div>
                <div className="p-6">
                    <WorkoutStatsCard stats={stats} />
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Workout Form and Calendar */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Workout Form */}
                    <div className="bg-white dark:bg-gray-900 rounded-xl border shadow-sm">
                        <div className="p-6 border-b">
                            <h2 className="text-lg font-semibold">Add New Workout</h2>
                            <p className="text-sm text-muted-foreground">
                                Log your workout session to track your progress
                            </p>
                        </div>
                        <div className="p-6">
                            <DashboardClient
                                initialWorkouts={workouts}
                                initialAiTips={aiTips}
                            />
                        </div>
                    </div>

                    {/* Calendar */}
                    <CalendarClient initialWorkouts={workouts} />
                </div>

                {/* Right Column - Stats and Activity */}
                <div className="space-y-6">
                    {/* AI Tips */}
                    <AITipDisplay tip={latestTip} />

                    {/* Streak Display */}
                    <StreakDisplay stats={stats} />

                    {/* Recent Activity */}
                    <RecentActivity workouts={workouts} limit={3} />
                </div>
            </div>

        </div>
    );
} 