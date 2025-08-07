'use client';

import { ReactNode, useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
    Activity,
    Settings,
    BarChart3,
    Calendar,
    Target,
    Users,
    LogOut,
    Menu,
    X,
    Bell,
    User,
    Search
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface DashboardLayoutProps {
    children: ReactNode;
}

const navigationItems = [
    {
        name: 'Dashboard',
        href: '/dashboard',
        icon: Activity,
        description: 'Overview and quick actions'
    },
    {
        name: 'Analytics',
        href: '/dashboard/analytics',
        icon: BarChart3,
        description: 'Detailed workout statistics'
    },
    {
        name: 'History',
        href: '/dashboard/history',
        icon: Calendar,
        description: 'Past workout records'
    },
    {
        name: 'Goals',
        href: '/dashboard/goals',
        icon: Target,
        description: 'Set and track fitness goals'
    },
    {
        name: 'Community',
        href: '/dashboard/community',
        icon: Users,
        description: 'Connect with other fitness enthusiasts'
    },
    {
        name: 'Settings',
        href: '/dashboard/settings',
        icon: Settings,
        description: 'Account and app preferences'
    }
];

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    // Close mobile menu when pressing escape
    useEffect(() => {
        const handleEscapeKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsMobileMenuOpen(false);
            }
        };

        document.addEventListener('keydown', handleEscapeKey);
        return () => {
            document.removeEventListener('keydown', handleEscapeKey);
        };
    }, []);

    const handleLogout = () => {
        // Clear authentication cookie
        document.cookie = 'demo-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        // Redirect to home page
        window.location.href = '/';
    };

    return (
        <div className="min-h-screen bg-indigo-50">
            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-40 w-full border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-gray-200/50 dark:border-gray-700/50">
                <div className="flex h-16 items-center justify-between px-4 lg:px-6">
                    {/* Mobile menu button */}
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="mr-2 lg:hidden"
                    >
                        <Menu className="h-5 w-5" />
                    </Button>

                    {/* Logo */}
                    <div className="flex items-center space-x-3 mr-6">
                        <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                            <Activity className="h-6 w-6 text-white" />
                        </div>
                        <div className="hidden sm:block">
                            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                FitTracker
                            </h1>
                        </div>
                    </div>

                    {/* Right side actions */}
                    <div className="flex items-center space-x-3">
                        {/* Notifications */}
                        <Button variant="ghost" size="sm" className="relative">
                            <Bell className="h-5 w-5" />
                            <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                                3
                            </Badge>
                        </Button>

                        {/* Profile */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                                    <Avatar className="h-9 w-9 ring-2 ring-blue-100 dark:ring-blue-900">
                                        <AvatarImage src="/api/placeholder/36/36" alt="User" />
                                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                                            JD
                                        </AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end" forceMount>
                                <div className="flex items-center justify-start gap-2 p-2">
                                    <div className="flex flex-col space-y-1 leading-none">
                                        <p className="font-medium">John Doe</p>
                                        <p className="w-[200px] truncate text-sm text-muted-foreground">
                                            john.doe@example.com
                                        </p>
                                    </div>
                                </div>
                                <DropdownMenuItem>
                                    <User className="mr-2 h-4 w-4" />
                                    <span>Profile</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={handleLogout}>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    <span>Log out</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </header>

            <div className="flex">
                {/* Mobile Sidebar Overlay */}
                {isMobileMenuOpen && (
                    <div className="fixed inset-0 z-50 lg:hidden">
                        <div className="fixed inset-0 bg-black/20" onClick={() => setIsMobileMenuOpen(false)} />
                        <div className="fixed left-0 top-0 z-50 h-full w-72 bg-white dark:bg-gray-900 shadow-xl">
                            <div className="flex h-full flex-col">
                                <div className="flex items-center justify-between p-4 border-b">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                                            <Activity className="h-5 w-5 text-white" />
                                        </div>
                                        <span className="font-semibold">FitTracker</span>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>

                                <nav className="flex-1 p-4 space-y-2">
                                    {navigationItems.map((item) => {
                                        const isActive = pathname === item.href;
                                        return (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                className={cn(
                                                    "flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
                                                    isActive
                                                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                                                        : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                                                )}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                <item.icon className="h-5 w-5" />
                                                <span>{item.name}</span>
                                            </Link>
                                        );
                                    })}
                                </nav>

                                <div className="p-4 border-t">
                                    <Button
                                        onClick={handleLogout}
                                        variant="outline"
                                        className="w-full"
                                    >
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Sign Out
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Desktop Sidebar */}
                <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 lg:z-50 lg:pt-16">
                    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-r border-gray-200/50 dark:border-gray-700/50 px-6 pb-4">
                        <nav className="flex flex-1 flex-col pt-8">
                            <ul role="list" className="flex flex-1 flex-col gap-y-7">
                                <li>
                                    <ul role="list" className="-mx-2 space-y-1">
                                        {navigationItems.map((item) => {
                                            const isActive = pathname === item.href;
                                            return (
                                                <li key={item.name}>
                                                    <Link
                                                        href={item.href}
                                                        className={cn(
                                                            "group flex gap-x-3 rounded-xl p-3 text-sm leading-6 font-semibold transition-all duration-200",
                                                            isActive
                                                                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                                                                : "text-gray-700 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800"
                                                        )}
                                                    >
                                                        <item.icon
                                                            className={cn(
                                                                "h-6 w-6 shrink-0",
                                                                isActive ? "text-white" : "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300"
                                                            )}
                                                        />
                                                        <span className="truncate">{item.name}</span>
                                                    </Link>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </li>

                                <li className="mt-auto">
                                        <Separator />
                                        <Button
                                            onClick={handleLogout}
                                            variant="outline"
                                            size="sm"
                                            className="w-full mt-3 p-5"
                                        >
                                            <LogOut className="mr-2 h-4 w-4" />
                                            Sign Out
                                        </Button>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="lg:pl-72 flex-1">
                    <div className="px-4 sm:px-6 lg:px-8 py-8">
                        <div className="mx-auto max-w-7xl">
                            {children}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
} 