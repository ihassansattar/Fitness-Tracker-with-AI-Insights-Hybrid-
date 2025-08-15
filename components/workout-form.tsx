'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Dumbbell, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { Workout, WorkoutType } from '@/lib/types';
import { getWorkoutCategory, estimateCaloriesBurned } from '@/lib/workout-utils';

const workoutSchema = z.object({
  type: z.enum([
    'run', 'pushups', 'yoga', 'cycling', 'weightlifting', 'swimming',
    'hiking', 'dancing', 'basketball', 'soccer', 'tennis', 'rowing',
    'pilates', 'boxing', 'crossfit'
  ] as const, {
    required_error: 'Please select a workout type.',
  }),
  date: z.coerce.date({ required_error: 'Please pick a date.' }),
  duration: z.coerce.number().min(1, 'Duration must be at least 1 minute').max(480, 'Duration cannot exceed 8 hours'),
  intensity: z.enum(['low', 'medium', 'high'], {
    required_error: 'Please select intensity level.',
  }),
  status: z.enum(['planned', 'in-progress', 'completed']).default('completed'),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  assignedTo: z.string().max(50).optional(),
  calories: z.coerce.number().min(0).max(2000).optional(),
  notes: z.string().max(200, 'Notes cannot exceed 200 characters').optional(),

  // Detailed tracking (optional)
  sets: z.coerce.number().min(1).max(20).optional(),
  reps: z.coerce.number().min(1).max(1000).optional(),
  weight: z.coerce.number().min(0).max(1000).optional(),
  distance: z.coerce.number().min(0).max(1000).optional(),
  pace: z.string().optional(),
  heartRateAvg: z.coerce.number().min(40).max(220).optional(),
  heartRateMax: z.coerce.number().min(40).max(220).optional(),
  perceivedExertion: z.coerce.number().min(1).max(10).optional(),
});

type WorkoutFormData = z.infer<typeof workoutSchema>;

interface WorkoutFormProps {
  onSubmit: (workout: Omit<Workout, 'id'>) => void;
}

export function WorkoutForm({ onSubmit }: WorkoutFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const form = useForm<WorkoutFormData>({
    resolver: zodResolver(workoutSchema),
    defaultValues: {
      type: undefined,
      date: new Date(),
      duration: undefined,
      intensity: undefined,
      status: 'completed',
      priority: 'medium',
      calories: undefined,
      notes: '',
    },
  });

  const watchedType = form.watch('type');
  const watchedDuration = form.watch('duration');
  const watchedIntensity = form.watch('intensity');

  // Auto-estimate calories if not manually entered
  const estimateCalories = () => {
    if (watchedType && watchedDuration && watchedIntensity) {
      const estimated = estimateCaloriesBurned(watchedType, watchedDuration, watchedIntensity);
      form.setValue('calories', estimated);
    }
  };

  const handleSubmit = async (data: WorkoutFormData) => {
    setIsSubmitting(true);
    try {
      const workoutData: Omit<Workout, 'id'> = {
        type: data.type,
        date: data.date,
        duration: data.duration,
        intensity: data.intensity,
        calories: data.calories,
        notes: data.notes,
        assignedTo: data.assignedTo,
        priority: data.priority,
        status: data.status,
        details: {
          sets: data.sets,
          reps: data.reps,
          weight: data.weight,
          distance: data.distance,
          pace: data.pace,
          heartRateAvg: data.heartRateAvg,
          heartRateMax: data.heartRateMax,
          perceivedExertion: data.perceivedExertion,
        },
      };

      // Remove undefined values from details
      if (workoutData.details) {
        Object.keys(workoutData.details).forEach(key => {
          if (workoutData.details![key as keyof typeof workoutData.details] === undefined) {
            delete workoutData.details![key as keyof typeof workoutData.details];
          }
        });

        // Remove details object if empty
        if (Object.keys(workoutData.details).length === 0) {
          delete workoutData.details;
        }
      }

      onSubmit(workoutData);
      form.reset({ type: undefined, date: new Date(), duration: undefined, intensity: undefined, status: 'completed', priority: 'medium', calories: undefined, notes: '' });
      setShowAdvanced(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Group workout types by category
  const workoutsByCategory = {
    cardio: [
      { value: 'run', label: 'Running', emoji: '🏃‍♂️' },
      { value: 'cycling', label: 'Cycling', emoji: '🚴‍♂️' },
      { value: 'swimming', label: 'Swimming', emoji: '🏊‍♂️' },
      { value: 'rowing', label: 'Rowing', emoji: '🚣‍♂️' },
      { value: 'hiking', label: 'Hiking', emoji: '🥾' },
    ],
    strength: [
      { value: 'weightlifting', label: 'Weightlifting', emoji: '🏋️‍♂️' },
      { value: 'pushups', label: 'Push-ups', emoji: '💪' },
      { value: 'boxing', label: 'Boxing', emoji: '🥊' },
      { value: 'crossfit', label: 'CrossFit', emoji: '💥' },
    ],
    flexibility: [
      { value: 'yoga', label: 'Yoga', emoji: '🧘‍♀️' },
      { value: 'pilates', label: 'Pilates', emoji: '🤸‍♀️' },
    ],
    sports: [
      { value: 'basketball', label: 'Basketball', emoji: '🏀' },
      { value: 'soccer', label: 'Soccer', emoji: '⚽' },
      { value: 'tennis', label: 'Tennis', emoji: '🎾' },
    ],
    mixed: [
      { value: 'dancing', label: 'Dancing', emoji: '💃' },
    ],
  };

  const allWorkoutTypes = Object.values(workoutsByCategory).flat();
  const filteredTypes = selectedCategory === 'all' ? allWorkoutTypes : workoutsByCategory[selectedCategory as keyof typeof workoutsByCategory];

  const intensityLevels = [
    { value: 'low', label: 'Low', color: 'bg-orange-100 text-orange-800' },
    { value: 'medium', label: 'Medium', color: 'bg-amber-100 text-amber-800' },
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-800' },
  ];

  const getDetailFields = (type: WorkoutType) => {
    const category = getWorkoutCategory(type);

    switch (category) {
      case 'strength':
        return ['sets', 'reps', 'weight'];
      case 'cardio':
        return ['distance', 'pace'];
      default:
        return [];
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="space-y-1">
        <div className="flex items-center gap-2">
          <Dumbbell className="h-5 w-5 text-primary" />
          <CardTitle className="text-xl">Log New Workout</CardTitle>
        </div>
        <CardDescription>
          Track your fitness journey with detailed workout logging
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            {/* Workout Type & Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Workout Type</FormLabel>
                    <div className="space-y-3">
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select workout type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {filteredTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              <div className="flex items-center gap-2">
                                <span>{type.emoji}</span>
                                <span>{type.label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date</FormLabel>
                    <FormControl>
                      <Input type="date" value={field.value ? new Date(field.value).toISOString().slice(0, 10) : ''} onChange={(e) => field.onChange(e.target.value)} />
                    </FormControl>
                    <FormDescription>
                      When did/will this workout occur?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Basic Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Duration (minutes)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="30"
                        {...field}
                        className="text-right"
                      />
                    </FormControl>
                    <FormDescription>
                      How long did you exercise?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="intensity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Intensity Level</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select intensity" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {intensityLevels.map((level) => (
                          <SelectItem key={level.value} value={level.value}>
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary" className={level.color}>
                                {level.label}
                              </Badge>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="planned">Planned</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="priority"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Priority</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="assignedTo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Assign To (optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., John" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="calories"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Calories Burned</FormLabel>
                    <div className="flex gap-2">
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="250"
                          {...field}
                          className="text-right"
                        />
                      </FormControl>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={estimateCalories}
                        disabled={!watchedType || !watchedDuration || !watchedIntensity}
                      >
                        Estimate
                      </Button>
                    </div>
                    <FormDescription>
                      Estimated calories burned (optional)
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Advanced/Detailed Tracking */}
            {watchedType && (
              <Collapsible open={showAdvanced} onOpenChange={setShowAdvanced}>
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 p-0 h-auto">
                    {showAdvanced ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    Advanced Tracking ({getWorkoutCategory(watchedType)} specific)
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border rounded-lg bg-muted/30">
                    {getDetailFields(watchedType).includes('sets') && (
                      <FormField
                        control={form.control}
                        name="sets"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Sets</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="3" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    {getDetailFields(watchedType).includes('reps') && (
                      <FormField
                        control={form.control}
                        name="reps"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Reps (per set)</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    {getDetailFields(watchedType).includes('weight') && (
                      <FormField
                        control={form.control}
                        name="weight"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Weight (lbs)</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="135" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    {getDetailFields(watchedType).includes('distance') && (
                      <FormField
                        control={form.control}
                        name="distance"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Distance (miles)</FormLabel>
                            <FormControl>
                              <Input type="number" step="0.1" placeholder="3.1" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    {getDetailFields(watchedType).includes('pace') && (
                      <FormField
                        control={form.control}
                        name="pace"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Pace (min/mile)</FormLabel>
                            <FormControl>
                              <Input placeholder="8:30" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    <FormField
                      control={form.control}
                      name="heartRateAvg"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Avg Heart Rate</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="140" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="heartRateMax"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Max Heart Rate</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="170" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CollapsibleContent>
              </Collapsible>
            )}

            {/* Notes */}
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes (optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="How did the workout feel? Any observations..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Add any additional notes about your workout
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              <Plus className="h-4 w-4 mr-2" />
              {isSubmitting ? 'Logging Workout...' : 'Log Workout'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
