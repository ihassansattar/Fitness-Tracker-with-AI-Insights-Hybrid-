'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Target, Plus, Trophy, Calendar, TrendingUp } from 'lucide-react';

interface Goal {
    id: string;
    title: string;
    type: 'workouts' | 'streak' | 'duration' | 'weight' | 'custom';
    target: number;
    current: number;
    unit: string;
    deadline: string;
    completed: boolean;
    createdAt: string;
}

const sampleGoals: Goal[] = [
    {
        id: '1',
        title: 'Complete 30 workouts this month',
        type: 'workouts',
        target: 30,
        current: 12,
        unit: 'workouts',
        deadline: '2024-02-29',
        completed: false,
        createdAt: '2024-01-01'
    },
    {
        id: '2',
        title: 'Maintain a 7-day workout streak',
        type: 'streak',
        target: 7,
        current: 3,
        unit: 'days',
        deadline: '2024-01-31',
        completed: false,
        createdAt: '2024-01-01'
    },
    {
        id: '3',
        title: 'Average 45 minutes per workout',
        type: 'duration',
        target: 45,
        current: 38,
        unit: 'minutes',
        deadline: '2024-02-15',
        completed: false,
        createdAt: '2024-01-01'
    }
];

export default function GoalsPage() {
    const [goals, setGoals] = useState<Goal[]>(sampleGoals);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newGoal, setNewGoal] = useState({
        title: '',
        type: 'workouts' as Goal['type'],
        target: 0,
        unit: 'workouts',
        deadline: ''
    });

    const handleAddGoal = () => {
        if (!newGoal.title || !newGoal.target || !newGoal.deadline) return;

        const goal: Goal = {
            id: Date.now().toString(),
            title: newGoal.title,
            type: newGoal.type,
            target: newGoal.target,
            current: 0,
            unit: newGoal.unit,
            deadline: newGoal.deadline,
            completed: false,
            createdAt: new Date().toISOString().split('T')[0]
        };

        setGoals(prev => [goal, ...prev]);
        setNewGoal({
            title: '',
            type: 'workouts',
            target: 0,
            unit: 'workouts',
            deadline: ''
        });
        setShowAddForm(false);
    };

    const getProgressPercentage = (goal: Goal) => {
        return Math.min((goal.current / goal.target) * 100, 100);
    };

    const getDaysUntilDeadline = (deadline: string) => {
        const today = new Date();
        const deadlineDate = new Date(deadline);
        const diffTime = deadlineDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const completedGoals = goals.filter(goal => goal.completed);
    const activeGoals = goals.filter(goal => !goal.completed);

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Fitness Goals</h1>
                    <p className="text-gray-600 mt-2">
                        Set and track your fitness objectives
                    </p>
                </div>
                <Button onClick={() => setShowAddForm(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Goal
                </Button>
            </div>

            {/* Add Goal Form */}
            {showAddForm && (
                <Card>
                    <CardHeader>
                        <CardTitle>Add New Goal</CardTitle>
                        <CardDescription>
                            Set a new fitness goal to track your progress
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="title">Goal Title</Label>
                                <Input
                                    id="title"
                                    value={newGoal.title}
                                    onChange={(e) => setNewGoal(prev => ({ ...prev, title: e.target.value }))}
                                    placeholder="e.g., Complete 30 workouts this month"
                                />
                            </div>
                            <div>
                                <Label htmlFor="type">Goal Type</Label>
                                <Select
                                    value={newGoal.type}
                                    onValueChange={(value: Goal['type']) => {
                                        setNewGoal(prev => ({
                                            ...prev,
                                            type: value,
                                            unit: value === 'workouts' ? 'workouts' :
                                                value === 'streak' ? 'days' :
                                                    value === 'duration' ? 'minutes' : 'units'
                                        }))
                                    }}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="workouts">Number of Workouts</SelectItem>
                                        <SelectItem value="streak">Workout Streak</SelectItem>
                                        <SelectItem value="duration">Average Duration</SelectItem>
                                        <SelectItem value="custom">Custom Goal</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="target">Target</Label>
                                <Input
                                    id="target"
                                    type="number"
                                    value={newGoal.target}
                                    onChange={(e) => setNewGoal(prev => ({ ...prev, target: parseInt(e.target.value) || 0 }))}
                                    placeholder="30"
                                />
                            </div>
                            <div>
                                <Label htmlFor="deadline">Deadline</Label>
                                <Input
                                    id="deadline"
                                    type="date"
                                    value={newGoal.deadline}
                                    onChange={(e) => setNewGoal(prev => ({ ...prev, deadline: e.target.value }))}
                                />
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={handleAddGoal}>Create Goal</Button>
                            <Button variant="outline" onClick={() => setShowAddForm(false)}>
                                Cancel
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Active Goals */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Active Goals</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {activeGoals.map((goal) => {
                        const progress = getProgressPercentage(goal);
                        const daysLeft = getDaysUntilDeadline(goal.deadline);

                        return (
                            <Card key={goal.id} className="relative">
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <Target className="h-5 w-5 text-primary" />
                                        <span className={`text-xs px-2 py-1 rounded-full ${daysLeft < 7 ? 'bg-red-100 text-red-800' :
                                            daysLeft < 14 ? 'bg-amber-100 text-amber-800' :
                                                'bg-orange-100 text-orange-800'
                                            }`}>
                                            {daysLeft} days left
                                        </span>
                                    </div>
                                    <CardTitle className="text-lg">{goal.title}</CardTitle>
                                    <CardDescription>
                                        {goal.current} / {goal.target} {goal.unit}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Progress value={progress} className="mb-4" />
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">
                                            {Math.round(progress)}% complete
                                        </span>
                                        <span className="font-medium">
                                            {goal.target - goal.current} {goal.unit} remaining
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
                {activeGoals.length === 0 && (
                    <Card>
                        <CardContent className="text-center py-8">
                            <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <p className="text-muted-foreground">No active goals yet</p>
                            <Button onClick={() => setShowAddForm(true)} className="mt-2">
                                Create your first goal
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </div>

            {/* Completed Goals */}
            {completedGoals.length > 0 && (
                <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Completed Goals</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {completedGoals.map((goal) => (
                            <Card key={goal.id} className="bg-orange-50 border-orange-200">
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <Trophy className="h-5 w-5 text-orange-600" />
                                        <span className="text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-800">
                                            Completed
                                        </span>
                                    </div>
                                    <CardTitle className="text-lg">{goal.title}</CardTitle>
                                    <CardDescription>
                                        Completed on {goal.deadline}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-sm text-orange-700">
                                        🎉 Congratulations! You achieved your goal!
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
} 