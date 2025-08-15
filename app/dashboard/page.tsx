import { WorkoutForm } from '@/components/workout-form';
import { AITipDisplay } from '@/components/ai-tip-display';
import { WorkoutStatsCard } from '@/components/workout-stats';
import { CalendarClient, RecentActivity, DashboardClient } from '@/components/dashboard';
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
            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Overview + Workout Form */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Fitness Overview (same width as form) */}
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

                    {/* Add New Workout */}
                    <div className="bg-white rounded-xl border shadow-sm">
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
                </div>

                {/* Right Column - Sticky AI Tip (top) + Recent Activity */}
                <div className="space-y-6 lg:sticky lg:top-24 self-start">
                    <AITipDisplay tip={latestTip} />
                    <RecentActivity workouts={workouts} limit={5} />
                </div>
            </div>

            {/* Calendar (full width at bottom) */}
            <CalendarClient initialWorkouts={workouts} />
        </div>
    );
} 