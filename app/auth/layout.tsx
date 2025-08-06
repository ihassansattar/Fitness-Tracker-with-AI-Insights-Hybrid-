'use client';

import { ReactNode } from 'react';
import Image from 'next/image';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

interface AuthLayoutProps {
    children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <div className="flex min-h-screen">
                {/* Left Side - Form */}
                <div className="flex-1 flex items-center justify-center p-8">
                    <div className="w-full max-w-md">
                        {children}
                    </div>
                </div>

                {/* Right Side - Image */}
                <div className="hidden lg:flex flex-1 bg-gradient-to-br from-blue-600 to-purple-600 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="relative z-10 flex items-center justify-center w-full">
                        <div className="text-center text-white p-8">
                            <div className="mb-8">
                                <h1 className="text-4xl font-bold mb-4">Welcome to FitTracker</h1>
                                <p className="text-xl opacity-90">
                                    Track your fitness journey with AI-powered insights
                                </p>
                            </div>

                            {/* Fitness-themed illustration */}
                            <div className="space-y-6">
                                {/* Option 1: GIF (commented out due to pixelation) */}
                                <div className="relative w-full max-w-md mx-auto">
                                    <DotLottieReact
                                        src="/assets/gif/auth.json"
                                        loop
                                        autoplay
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            </div>

                            <div className="mt-12 space-y-6">
                                <div className="grid grid-cols-1 gap-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
                                        <span className="text-sm">AI-powered workout insights</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
                                        <span className="text-sm">Track 15+ workout types</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
                                        <span className="text-sm">Streak tracking & motivation</span>
                                    </div>
                                </div>
                                <p className="text-sm opacity-75">
                                    Join thousands of users achieving their fitness goals
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
