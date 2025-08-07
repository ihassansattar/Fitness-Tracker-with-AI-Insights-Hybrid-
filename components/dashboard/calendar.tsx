'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, X, Clock, Flame, Target, User, Edit, Trash2, CheckCircle2, Play, AlertTriangle } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek, isToday } from 'date-fns';
import { Workout, WorkoutType } from '@/lib/types';
import { getWorkoutIcon, getWorkoutTypeLabel, estimateCaloriesBurned } from '@/lib/workout-utils';
import { cn } from '@/lib/utils';

interface FitnessCalendarProps {
    workouts: Workout[];
    onWorkoutAdded?: (workout: Omit<Workout, 'id' | 'date'>) => void;
    onWorkoutUpdated?: (id: string, workout: Partial<Workout>) => void;
    onWorkoutDeleted?: (id: string) => void;
}

interface WorkoutFormData {
    type: WorkoutType;
    duration: number;
    intensity: 'low' | 'medium' | 'high';
    calories?: number;
    notes?: string;
    assignedTo?: string;
    priority: 'low' | 'medium' | 'high';
    status: 'planned' | 'in-progress' | 'completed';
}

const initialFormData: WorkoutFormData = {
    type: 'run',
    duration: 30,
    intensity: 'medium',
    calories: undefined,
    notes: '',
    assignedTo: '',
    priority: 'medium',
    status: 'planned',
};

export function FitnessCalendar({
    workouts,
    onWorkoutAdded,
    onWorkoutUpdated,
    onWorkoutDeleted
}: FitnessCalendarProps) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [showAddWorkout, setShowAddWorkout] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
    const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
    const [formData, setFormData] = useState<WorkoutFormData>(initialFormData);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
    const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

    const handlePreviousMonth = () => {
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    };

    const handleDateClick = (date: Date) => {
        if (!isSameMonth(date, currentDate)) {
            return;
        }

        setSelectedDate(date);
        setFormData(prev => ({
            ...prev,
            notes: `Workout planned for ${format(date, 'MMM d, yyyy')}`
        }));
        setShowAddWorkout(true);
    };

    const handleWorkoutClick = (workout: Workout, e: React.MouseEvent) => {
        e.stopPropagation();
        setSelectedWorkout(workout);
        setFormData({
            type: workout.type,
            duration: workout.duration,
            intensity: workout.intensity,
            calories: workout.calories,
            notes: workout.notes || '',
            assignedTo: workout.assignedTo || '',
            priority: workout.priority || 'medium',
            status: workout.status || 'planned',
        });
        setShowEditForm(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const workoutData: Omit<Workout, 'id' | 'date'> = {
                type: formData.type,
                duration: formData.duration,
                intensity: formData.intensity,
                calories: formData.calories,
                notes: formData.notes,
                assignedTo: formData.assignedTo,
                priority: formData.priority,
                status: formData.status,
                date: selectedDate || new Date(),
            };

            onWorkoutAdded?.(workoutData);
            setShowAddWorkout(false);
            setFormData(initialFormData);
        } catch (error) {
            console.error('Failed to add workout:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedWorkout) return;

        setIsSubmitting(true);
        try {
            onWorkoutUpdated?.(selectedWorkout.id, {
                type: formData.type,
                duration: formData.duration,
                intensity: formData.intensity,
                calories: formData.calories,
                notes: formData.notes,
                assignedTo: formData.assignedTo,
                priority: formData.priority,
                status: formData.status,
            });
            setShowEditForm(false);
            setSelectedWorkout(null);
        } catch (error) {
            console.error('Failed to update workout:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async () => {
        if (!showDeleteConfirm) return;

        setIsSubmitting(true);
        try {
            onWorkoutDeleted?.(showDeleteConfirm);
            setShowDeleteConfirm(null);
            setSelectedWorkout(null);
        } catch (error) {
            console.error('Failed to delete workout:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const getWorkoutsForDate = (date: Date) => {
        const dateStr = format(date, 'yyyy-MM-dd');
        return workouts.filter(workout =>
            format(new Date(workout.date), 'yyyy-MM-dd') === dateStr
        );
    };

    const getWorkoutStatusIcon = (workout: Workout) => {
        switch (workout.status) {
            case 'completed':
                return <CheckCircle2 className="h-3 w-3 text-green-500 flex-shrink-0" />;
            case 'in-progress':
                return <Play className="h-3 w-3 text-yellow-500 flex-shrink-0" />;
            default:
                return <Clock className="h-3 w-3 text-blue-500 flex-shrink-0" />;
        }
    };

    const getWorkoutPriorityColor = (priority: string, isCompleted: boolean) => {
        if (isCompleted) {
            return 'bg-gray-200/50 text-gray-500';
        }

        switch (priority) {
            case 'high':
                return 'bg-red-500/10 text-red-400';
            case 'medium':
                return 'bg-yellow-500/10 text-yellow-400';
            case 'low':
                return 'bg-green-500/10 text-green-400';
            default:
                return 'bg-blue-500/10 text-blue-400';
        }
    };

    const workoutTypes: WorkoutType[] = [
        'run', 'pushups', 'yoga', 'cycling', 'weightlifting', 'swimming',
        'hiking', 'dancing', 'basketball', 'soccer', 'tennis', 'rowing',
        'pilates', 'boxing', 'crossfit'
    ];

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            <CalendarIcon className="h-5 w-5" />
                            Fitness Calendar
                        </CardTitle>
                        <CardDescription>
                            Plan and track your workouts
                        </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handlePreviousMonth}
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <span className="text-sm font-medium min-w-[100px] text-center">
                            {format(currentDate, 'MMMM yyyy')}
                        </span>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleNextMonth}
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-7 gap-1">
                    {/* Day headers */}
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div
                            key={day}
                            className="text-center text-sm font-medium text-muted-foreground py-2"
                        >
                            {day}
                        </div>
                    ))}

                    {/* Calendar days */}
                    {calendarDays.map((date) => {
                        const dayWorkouts = getWorkoutsForDate(date);
                        const isCurrentMonth = isSameMonth(date, currentDate);
                        const isCurrentDay = isToday(date);

                        return (
                            <div
                                key={date.toISOString()}
                                className={cn(
                                    "min-h-[100px] p-2 border rounded-md transition-colors duration-200",
                                    isCurrentMonth
                                        ? "bg-white cursor-pointer hover:border-gray-500"
                                        : "bg-gray-50 opacity-60 cursor-not-allowed",
                                    isCurrentDay && "ring-2 ring-blue-500"
                                )}
                                onClick={() => handleDateClick(date)}
                            >
                                <div className="flex justify-between items-start">
                                    <span
                                        className={cn(
                                            "text-sm font-medium",
                                            isCurrentMonth
                                                ? "text-gray-900"
                                                : "text-gray-400"
                                        )}
                                    >
                                        {format(date, 'd')}
                                    </span>
                                    {dayWorkouts.length > 0 && (
                                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500/10 text-xs font-medium text-blue-400">
                                            {dayWorkouts.length}
                                        </span>
                                    )}
                                </div>

                                <div className="mt-2 space-y-1">
                                    {dayWorkouts.map(workout => {
                                        const isCompleted = workout.status === 'completed';
                                        return (
                                            <div
                                                key={workout.id}
                                                className={cn(
                                                    "text-xs p-2 rounded flex items-center justify-between group transition-colors duration-200 cursor-pointer",
                                                    getWorkoutPriorityColor(workout.priority || 'medium', isCompleted),
                                                    isCompleted && "opacity-60"
                                                )}
                                                onClick={(e) => handleWorkoutClick(workout, e)}
                                            >
                                                <div className="flex items-center space-x-2 flex-1 min-w-0">
                                                    {getWorkoutStatusIcon(workout)}
                                                    <div className="truncate">
                                                        <div className={cn(
                                                            "font-medium truncate",
                                                            isCompleted && "line-through"
                                                        )}>
                                                            {getWorkoutTypeLabel(workout.type)}
                                                        </div>
                                                        <div className="text-xs opacity-75 truncate">
                                                            {workout.duration}min
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-1">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setShowDeleteConfirm(workout.id);
                                                        }}
                                                        className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-red-500/20 rounded transition-opacity duration-200"
                                                    >
                                                        <Trash2 className="h-3 w-3 text-red-400" />
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Legend */}
                <div className="mt-4 pt-4 border-t">
                    <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span>Completed</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                            <span>In Progress</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span>Planned</span>
                        </div>
                    </div>
                </div>
            </CardContent>

            {/* Add Workout Dialog */}
            <Dialog open={showAddWorkout} onOpenChange={setShowAddWorkout}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Add Workout</DialogTitle>
                        <DialogDescription>
                            Plan a new workout for {selectedDate ? format(selectedDate, 'MMM d, yyyy') : 'selected date'}
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <Label htmlFor="type">Workout Type</Label>
                            <Select value={formData.type} onValueChange={(value: WorkoutType) => setFormData(prev => ({ ...prev, type: value }))}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {workoutTypes.map(type => (
                                        <SelectItem key={type} value={type}>
                                            {getWorkoutTypeLabel(type)}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="duration">Duration (min)</Label>
                                <Input
                                    id="duration"
                                    type="number"
                                    value={formData.duration}
                                    onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) || 0 }))}
                                    min="1"
                                    max="480"
                                />
                            </div>
                            <div>
                                <Label htmlFor="intensity">Intensity</Label>
                                <Select value={formData.intensity} onValueChange={(value: 'low' | 'medium' | 'high') => setFormData(prev => ({ ...prev, intensity: value }))}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="low">Low</SelectItem>
                                        <SelectItem value="medium">Medium</SelectItem>
                                        <SelectItem value="high">High</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="priority">Priority</Label>
                            <Select value={formData.priority} onValueChange={(value: 'low' | 'medium' | 'high') => setFormData(prev => ({ ...prev, priority: value }))}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="low">Low</SelectItem>
                                    <SelectItem value="medium">Medium</SelectItem>
                                    <SelectItem value="high">High</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div>
                            <Label htmlFor="notes">Notes</Label>
                            <Textarea
                                id="notes"
                                value={formData.notes}
                                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                                placeholder="Add any notes about this workout..."
                            />
                        </div>

                        <div className="flex justify-end space-x-2">
                            <Button type="button" variant="outline" onClick={() => setShowAddWorkout(false)}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? 'Adding...' : 'Add Workout'}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Edit Workout Dialog */}
            <Dialog open={showEditForm} onOpenChange={setShowEditForm}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Edit Workout</DialogTitle>
                        <DialogDescription>
                            Update workout details
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleUpdate} className="space-y-4">
                        <div>
                            <Label htmlFor="edit-type">Workout Type</Label>
                            <Select value={formData.type} onValueChange={(value: WorkoutType) => setFormData(prev => ({ ...prev, type: value }))}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {workoutTypes.map(type => (
                                        <SelectItem key={type} value={type}>
                                            {getWorkoutTypeLabel(type)}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="edit-duration">Duration (min)</Label>
                                <Input
                                    id="edit-duration"
                                    type="number"
                                    value={formData.duration}
                                    onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) || 0 }))}
                                    min="1"
                                    max="480"
                                />
                            </div>
                            <div>
                                <Label htmlFor="edit-intensity">Intensity</Label>
                                <Select value={formData.intensity} onValueChange={(value: 'low' | 'medium' | 'high') => setFormData(prev => ({ ...prev, intensity: value }))}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="low">Low</SelectItem>
                                        <SelectItem value="medium">Medium</SelectItem>
                                        <SelectItem value="high">High</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="edit-status">Status</Label>
                            <Select value={formData.status} onValueChange={(value: 'planned' | 'in-progress' | 'completed') => setFormData(prev => ({ ...prev, status: value }))}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="planned">Planned</SelectItem>
                                    <SelectItem value="in-progress">In Progress</SelectItem>
                                    <SelectItem value="completed">Completed</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div>
                            <Label htmlFor="edit-notes">Notes</Label>
                            <Textarea
                                id="edit-notes"
                                value={formData.notes}
                                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                                placeholder="Add any notes about this workout..."
                            />
                        </div>

                        <div className="flex justify-end space-x-2">
                            <Button type="button" variant="outline" onClick={() => setShowEditForm(false)}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? 'Updating...' : 'Update Workout'}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={!!showDeleteConfirm} onOpenChange={(open) => !open && setShowDeleteConfirm(null)}>
                <DialogContent className="max-w-sm">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5 text-red-500" />
                            Delete Workout
                        </DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete this workout? This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setShowDeleteConfirm(null)}>
                            Cancel
                        </Button>
                        <Button variant="destructive" onClick={handleDelete} disabled={isSubmitting}>
                            {isSubmitting ? 'Deleting...' : 'Delete'}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </Card>
    );
} 