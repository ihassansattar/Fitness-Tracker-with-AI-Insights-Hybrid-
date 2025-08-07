'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Settings, User, Bell, Shield, Palette, Download, Trash2, Save } from 'lucide-react';

export default function SettingsPage() {
    const [settings, setSettings] = useState({
        notifications: {
            workoutReminders: true,
            achievementAlerts: true,
            weeklyReports: false,
            communityUpdates: true
        },
        privacy: {
            profileVisibility: 'public',
            showWorkoutHistory: true,
            allowMessages: true
        },
        appearance: {
            theme: 'system',
            compactMode: false
        },
        data: {
            autoBackup: true,
            exportFormat: 'json'
        }
    });

    const [profile, setProfile] = useState({
        name: 'John Doe',
        email: 'john.doe@example.com',
        avatar: '/api/placeholder/100/100',
        timezone: 'UTC-5',
        units: 'metric'
    });

    const handleSettingChange = (category: string, setting: string, value: any) => {
        setSettings(prev => ({
            ...prev,
            [category]: {
                ...prev[category as keyof typeof prev],
                [setting]: value
            }
        }));
    };

    const handleProfileChange = (field: string, value: string) => {
        setProfile(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSaveSettings = () => {
        // TODO: Implement save functionality
        console.log('Saving settings:', settings);
        console.log('Saving profile:', profile);
    };

    const handleExportData = () => {
        // TODO: Implement data export
        console.log('Exporting data...');
    };

    const handleDeleteAccount = () => {
        // TODO: Implement account deletion
        if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            console.log('Deleting account...');
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
                <p className="text-gray-600 mt-2">
                    Manage your account preferences and app settings
                </p>
            </div>

            {/* Profile Settings */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        Profile Settings
                    </CardTitle>
                    <CardDescription>
                        Update your personal information and preferences
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={profile.avatar} alt={profile.name} />
                            <AvatarFallback>{profile.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                            <Button variant="outline">Change Avatar</Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                                id="name"
                                value={profile.name}
                                onChange={(e) => handleProfileChange('name', e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={profile.email}
                                onChange={(e) => handleProfileChange('email', e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="timezone">Timezone</Label>
                            <Select value={profile.timezone} onValueChange={(value) => handleProfileChange('timezone', value)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="UTC-8">Pacific Time (UTC-8)</SelectItem>
                                    <SelectItem value="UTC-5">Eastern Time (UTC-5)</SelectItem>
                                    <SelectItem value="UTC+0">UTC</SelectItem>
                                    <SelectItem value="UTC+1">Central European Time (UTC+1)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label htmlFor="units">Units</Label>
                            <Select value={profile.units} onValueChange={(value) => handleProfileChange('units', value)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="metric">Metric (kg, km)</SelectItem>
                                    <SelectItem value="imperial">Imperial (lbs, miles)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bell className="h-5 w-5" />
                        Notifications
                    </CardTitle>
                    <CardDescription>
                        Choose what notifications you want to receive
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="workout-reminders">Workout Reminders</Label>
                            <p className="text-sm text-muted-foreground">Daily reminders to complete your workout</p>
                        </div>
                        <Switch
                            id="workout-reminders"
                            checked={settings.notifications.workoutReminders}
                            onCheckedChange={(checked) => handleSettingChange('notifications', 'workoutReminders', checked)}
                        />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="achievement-alerts">Achievement Alerts</Label>
                            <p className="text-sm text-muted-foreground">Get notified when you unlock achievements</p>
                        </div>
                        <Switch
                            id="achievement-alerts"
                            checked={settings.notifications.achievementAlerts}
                            onCheckedChange={(checked) => handleSettingChange('notifications', 'achievementAlerts', checked)}
                        />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="weekly-reports">Weekly Reports</Label>
                            <p className="text-sm text-muted-foreground">Receive weekly fitness progress summaries</p>
                        </div>
                        <Switch
                            id="weekly-reports"
                            checked={settings.notifications.weeklyReports}
                            onCheckedChange={(checked) => handleSettingChange('notifications', 'weeklyReports', checked)}
                        />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="community-updates">Community Updates</Label>
                            <p className="text-sm text-muted-foreground">Updates from your fitness community</p>
                        </div>
                        <Switch
                            id="community-updates"
                            checked={settings.notifications.communityUpdates}
                            onCheckedChange={(checked) => handleSettingChange('notifications', 'communityUpdates', checked)}
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Privacy Settings */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Shield className="h-5 w-5" />
                        Privacy & Security
                    </CardTitle>
                    <CardDescription>
                        Control your privacy settings and data sharing
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="profile-visibility">Profile Visibility</Label>
                        <Select
                            value={settings.privacy.profileVisibility}
                            onValueChange={(value) => handleSettingChange('privacy', 'profileVisibility', value)}
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="public">Public</SelectItem>
                                <SelectItem value="friends">Friends Only</SelectItem>
                                <SelectItem value="private">Private</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="show-workout-history">Show Workout History</Label>
                            <p className="text-sm text-muted-foreground">Allow others to see your workout history</p>
                        </div>
                        <Switch
                            id="show-workout-history"
                            checked={settings.privacy.showWorkoutHistory}
                            onCheckedChange={(checked) => handleSettingChange('privacy', 'showWorkoutHistory', checked)}
                        />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="allow-messages">Allow Messages</Label>
                            <p className="text-sm text-muted-foreground">Allow community members to message you</p>
                        </div>
                        <Switch
                            id="allow-messages"
                            checked={settings.privacy.allowMessages}
                            onCheckedChange={(checked) => handleSettingChange('privacy', 'allowMessages', checked)}
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Appearance Settings */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Palette className="h-5 w-5" />
                        Appearance
                    </CardTitle>
                    <CardDescription>
                        Customize the look and feel of the app
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="theme">Theme</Label>
                        <Select
                            value={settings.appearance.theme}
                            onValueChange={(value) => handleSettingChange('appearance', 'theme', value)}
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="light">Light</SelectItem>
                                <SelectItem value="dark">Dark</SelectItem>
                                <SelectItem value="system">System</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="compact-mode">Compact Mode</Label>
                            <p className="text-sm text-muted-foreground">Use a more compact layout</p>
                        </div>
                        <Switch
                            id="compact-mode"
                            checked={settings.appearance.compactMode}
                            onCheckedChange={(checked) => handleSettingChange('appearance', 'compactMode', checked)}
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Data Management */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Download className="h-5 w-5" />
                        Data Management
                    </CardTitle>
                    <CardDescription>
                        Export your data or manage your account
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="auto-backup">Auto Backup</Label>
                            <p className="text-sm text-muted-foreground">Automatically backup your data</p>
                        </div>
                        <Switch
                            id="auto-backup"
                            checked={settings.data.autoBackup}
                            onCheckedChange={(checked) => handleSettingChange('data', 'autoBackup', checked)}
                        />
                    </div>
                    <Separator />
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={handleExportData}>
                            <Download className="h-4 w-4 mr-2" />
                            Export Data
                        </Button>
                        <Button variant="destructive" onClick={handleDeleteAccount}>
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete Account
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
                <Button onClick={handleSaveSettings} className="w-full md:w-auto">
                    <Save className="h-4 w-4 mr-2" />
                    Save Settings
                </Button>
            </div>
        </div>
    );
} 