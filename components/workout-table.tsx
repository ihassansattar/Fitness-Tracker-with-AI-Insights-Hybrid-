'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Filter } from 'lucide-react';
import { Workout } from '@/lib/types';
import { getWorkoutIcon, formatDuration } from '@/lib/workout-utils';

interface WorkoutTableProps {
  workouts: Workout[];
}

export function WorkoutTable({ workouts }: WorkoutTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterIntensity, setFilterIntensity] = useState<string>('all');

  const filteredWorkouts = workouts.filter(workout => {
    const matchesSearch = workout.notes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workout.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || workout.type === filterType;
    const matchesIntensity = filterIntensity === 'all' || workout.intensity === filterIntensity;
    
    return matchesSearch && matchesType && matchesIntensity;
  });

  const getIntensityColor = (intensity: Workout['intensity']) => {
    const colors = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-red-100 text-red-800',
    };
    return colors[intensity];
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Workout History</CardTitle>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search workouts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="run">🏃‍♂️ Running</SelectItem>
              <SelectItem value="pushups">💪 Push-ups</SelectItem>
              <SelectItem value="yoga">🧘‍♀️ Yoga</SelectItem>
              <SelectItem value="cycling">🚴‍♂️ Cycling</SelectItem>
              <SelectItem value="weightlifting">🏋️‍♂️ Weightlifting</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterIntensity} onValueChange={setFilterIntensity}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by intensity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Intensities</SelectItem>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {filteredWorkouts.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Filter className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No workouts found matching your criteria</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Intensity</TableHead>
                  <TableHead>Calories</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredWorkouts
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map((workout) => (
                    <TableRow key={workout.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span>{getWorkoutIcon(workout.type)}</span>
                          <span className="capitalize">{workout.type}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {new Date(workout.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell>{formatDuration(workout.duration)}</TableCell>
                      <TableCell>
                        <Badge className={getIntensityColor(workout.intensity)}>
                          {workout.intensity.charAt(0).toUpperCase() + workout.intensity.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {workout.calories ? `${workout.calories} cal` : '-'}
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <span className="truncate block">
                          {workout.notes || '-'}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}