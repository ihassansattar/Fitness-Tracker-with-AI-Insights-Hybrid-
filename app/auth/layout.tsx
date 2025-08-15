'use client';

import { ReactNode } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { usePathname } from 'next/navigation';

interface AuthLayoutProps {
    children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
    const pathname = usePathname();
    const isRegister = pathname?.includes('/register');

    const heading = isRegister ? 'Join FitTracker' : 'Welcome back';
    const subheading = isRegister
        ? 'Create your free account and start tracking smarter today.'
        : 'Log in to continue your fitness journey with AI-powered insights.';

    const bullets = isRegister
        ? [
            'Personalized workout plans that adapt to you',
            'Track 15+ workout types effortlessly',
            'AI tips, streaks, and weekly progress summaries',
        ]
        : [
            'Resume your progress and keep the streak alive',
            'Sync securely across all your devices',
            'Fresh AI insights to keep you motivated',
        ];

    const footerText = isRegister
        ? 'Start strong — your future self will thank you.'
        : 'Good to see you again — let’s make today count.';

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-orange-50">
            <div className="flex min-h-screen">
                {/* Left Side - Form */}
                <div className="flex-1 flex items-center justify-center p-8">
                    <div className="w-full max-w-md">
                        {children}
                    </div>
                </div>

                {/* Right Side - Visual */}
                <div className="hidden lg:flex flex-1 relative overflow-hidden bg-gray-100">
                    {/* Brand glow accents */}
                    <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-orange-500/30 blur-3xl" />
                    <div className="absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-rose-500/25 blur-3xl" />
                    <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_20%_20%,_rgba(255,115,0,0.12),_transparent_40%),_radial-gradient(circle_at_80%_80%,_rgba(244,63,94,0.12),_transparent_45%)]" />

                    <div className="relative z-10 flex items-center justify-center w-full">
                        <div className="text-center text-black p-8">
                            <div className="mb-8">
                                <h1 className="text-4xl font-bold mb-4">{heading}</h1>
                                <p className="text-xl opacity-90">
                                    {subheading}
                                </p>
                            </div>

                            {/* Fitness-themed illustration */}
                            <div className="space-y-6">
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
                                    {bullets.map((text) => (
                                        <div key={text} className="flex items-center space-x-3">
                                            <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
                                            <span className="text-sm">{text}</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-sm opacity-75">
                                    {footerText}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
