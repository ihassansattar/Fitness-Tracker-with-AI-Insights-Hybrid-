import { Workout, AITip } from './types';

export const sampleWorkouts: Workout[] = [
  {
    id: '1',
    type: 'run',
    duration: 30,
    intensity: 'medium',
    calories: 300,
    notes: 'Morning jog in the park',
    date: new Date(2025, 0, 15),
  },
  {
    id: '2',
    type: 'weightlifting',
    duration: 45,
    intensity: 'high',
    calories: 250,
    notes: 'Upper body strength training',
    date: new Date(2025, 0, 14),
  },
  {
    id: '3',
    type: 'yoga',
    duration: 60,
    intensity: 'low',
    calories: 180,
    notes: 'Vinyasa flow session',
    date: new Date(2025, 0, 13),
  },
  {
    id: '4',
    type: 'cycling',
    duration: 40,
    intensity: 'medium',
    calories: 320,
    notes: 'Indoor cycling class',
    date: new Date(2025, 0, 12),
  },
  {
    id: '5',
    type: 'pushups',
    duration: 15,
    intensity: 'high',
    calories: 80,
    notes: '3 sets of 20 reps',
    date: new Date(2025, 0, 11),
  },
];

export const sampleTips: AITip[] = [
  {
    id: '1',
    workoutId: '1',
    tip: 'Great run! Remember to hydrate well and consider some light stretching to aid recovery.',
    category: 'hydration',
    createdAt: new Date(2025, 0, 15),
  },
  {
    id: '2',
    workoutId: '2',
    tip: 'Excellent strength training session! Make sure to get adequate protein within 30 minutes post-workout.',
    category: 'nutrition',
    createdAt: new Date(2025, 0, 14),
  },
];