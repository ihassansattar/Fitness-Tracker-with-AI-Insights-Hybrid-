'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Users, Trophy, TrendingUp, Heart, MessageCircle, Share2 } from 'lucide-react';

interface CommunityMember {
    id: string;
    name: string;
    avatar: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Elite';
    streak: number;
    totalWorkouts: number;
    achievements: string[];
    isOnline: boolean;
    lastActive: string;
}

const sampleMembers: CommunityMember[] = [
    {
        id: '1',
        name: 'Sarah Johnson',
        avatar: '/api/placeholder/40/40',
        level: 'Advanced',
        streak: 15,
        totalWorkouts: 127,
        achievements: ['30-day streak', '100 workouts', 'Early bird'],
        isOnline: true,
        lastActive: '2 minutes ago'
    },
    {
        id: '2',
        name: 'Mike Chen',
        avatar: '/api/placeholder/40/40',
        level: 'Elite',
        streak: 45,
        totalWorkouts: 342,
        achievements: ['100-day streak', '500 workouts', 'Marathon runner'],
        isOnline: false,
        lastActive: '1 hour ago'
    },
    {
        id: '3',
        name: 'Emma Davis',
        avatar: '/api/placeholder/40/40',
        level: 'Intermediate',
        streak: 8,
        totalWorkouts: 67,
        achievements: ['7-day streak', '50 workouts'],
        isOnline: true,
        lastActive: '5 minutes ago'
    },
    {
        id: '4',
        name: 'Alex Rodriguez',
        avatar: '/api/placeholder/40/40',
        level: 'Beginner',
        streak: 3,
        totalWorkouts: 12,
        achievements: ['First workout', '3-day streak'],
        isOnline: false,
        lastActive: '2 hours ago'
    },
    {
        id: '5',
        name: 'Lisa Wang',
        avatar: '/api/placeholder/40/40',
        level: 'Advanced',
        streak: 22,
        totalWorkouts: 189,
        achievements: ['20-day streak', '150 workouts', 'Weight lifter'],
        isOnline: true,
        lastActive: '10 minutes ago'
    },
    {
        id: '6',
        name: 'David Thompson',
        avatar: '/api/placeholder/40/40',
        level: 'Elite',
        streak: 67,
        totalWorkouts: 456,
        achievements: ['60-day streak', '400 workouts', 'Iron man'],
        isOnline: false,
        lastActive: '30 minutes ago'
    }
];

const achievements = [
    { name: 'First Workout', description: 'Complete your first workout', icon: '🎯' },
    { name: '7-Day Streak', description: 'Work out for 7 consecutive days', icon: '🔥' },
    { name: '30-Day Streak', description: 'Work out for 30 consecutive days', icon: '⚡' },
    { name: '100 Workouts', description: 'Complete 100 total workouts', icon: '💪' },
    { name: 'Early Bird', description: 'Complete 10 workouts before 7 AM', icon: '🌅' },
    { name: 'Weekend Warrior', description: 'Work out on 10 consecutive weekends', icon: '🏆' }
];

export default function CommunityPage() {
    const [selectedFilter, setSelectedFilter] = useState<'all' | 'online' | 'elite'>('all');

    const filteredMembers = sampleMembers.filter(member => {
        if (selectedFilter === 'online') return member.isOnline;
        if (selectedFilter === 'elite') return member.level === 'Elite';
        return true;
    });

    const getLevelColor = (level: string) => {
        switch (level) {
            case 'Elite': return 'bg-orange-100 text-orange-800';
            case 'Advanced': return 'bg-rose-100 text-rose-800';
            case 'Intermediate': return 'bg-amber-100 text-amber-800';
            case 'Beginner': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Community</h1>
                <p className="text-gray-600 mt-2">
                    Connect with fellow fitness enthusiasts and celebrate achievements
                </p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Members</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{sampleMembers.filter(m => m.isOnline).length}</div>
                        <p className="text-xs text-muted-foreground">
                            {sampleMembers.length} total members
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Top Streak</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {Math.max(...sampleMembers.map(m => m.streak))} days
                        </div>
                        <p className="text-xs text-muted-foreground">
                            by {sampleMembers.find(m => m.streak === Math.max(...sampleMembers.map(m => m.streak)))?.name}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Elite Members</CardTitle>
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {sampleMembers.filter(m => m.level === 'Elite').length}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Elite level achievers
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2">
                <Button
                    variant={selectedFilter === 'all' ? 'default' : 'outline'}
                    onClick={() => setSelectedFilter('all')}
                >
                    All Members
                </Button>
                <Button
                    variant={selectedFilter === 'online' ? 'default' : 'outline'}
                    onClick={() => setSelectedFilter('online')}
                >
                    Online Now
                </Button>
                <Button
                    variant={selectedFilter === 'elite' ? 'default' : 'outline'}
                    onClick={() => setSelectedFilter('elite')}
                >
                    Elite Members
                </Button>
            </div>

            {/* Community Members */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Community Members</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredMembers.map((member) => (
                        <Card key={member.id} className="hover:shadow-md transition-shadow">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="relative">
                                            <Avatar>
                                                <AvatarImage src={member.avatar} alt={member.name} />
                                                <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                            </Avatar>
                                            {member.isOnline && (
                                                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-orange-500 rounded-full border-2 border-white"></div>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">{member.name}</h3>
                                            <Badge className={getLevelColor(member.level)}>
                                                {member.level}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Current Streak:</span>
                                    <span className="font-medium">{member.streak} days</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Total Workouts:</span>
                                    <span className="font-medium">{member.totalWorkouts}</span>
                                </div>
                                <div className="space-y-2">
                                    <span className="text-sm font-medium">Achievements:</span>
                                    <div className="flex flex-wrap gap-1">
                                        {member.achievements.slice(0, 2).map((achievement, index) => (
                                            <Badge key={index} variant="secondary" className="text-xs">
                                                {achievement}
                                            </Badge>
                                        ))}
                                        {member.achievements.length > 2 && (
                                            <Badge variant="outline" className="text-xs">
                                                +{member.achievements.length - 2} more
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                                <div className="flex gap-2 pt-2">
                                    <Button size="sm" variant="outline" className="flex-1">
                                        <Heart className="h-3 w-3 mr-1" />
                                        Like
                                    </Button>
                                    <Button size="sm" variant="outline" className="flex-1">
                                        <MessageCircle className="h-3 w-3 mr-1" />
                                        Message
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Achievements Section */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Available Achievements</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {achievements.map((achievement, index) => (
                        <Card key={index} className="hover:shadow-md transition-shadow">
                            <CardContent className="p-4">
                                <div className="flex items-center gap-3">
                                    <div className="text-2xl">{achievement.icon}</div>
                                    <div>
                                        <h3 className="font-semibold">{achievement.name}</h3>
                                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
} 