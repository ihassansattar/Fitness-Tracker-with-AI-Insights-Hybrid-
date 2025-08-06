'use client';

import { useState, Suspense } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Activity, Mail, Lock } from 'lucide-react';
import { FormInputWithLabel } from '@/components/input-with-label';
import Link from 'next/link';
import { loginSchema } from '@/lib/zod';
import { useRouter, useSearchParams } from 'next/navigation';

type LoginFormData = z.infer<typeof loginSchema>;

function LoginForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    const redirectTo = searchParams.get('redirect') || '/dashboard';

    const form = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
            rememberMe: false,
        },
    });

    const handleSubmit = async (data: LoginFormData) => {
        setIsSubmitting(true);
        try {
            // TODO: Implement actual login logic with your backend
            console.log('Login data:', data);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Set authentication cookie (for demo purposes)
            document.cookie = 'demo-auth=true; path=/; max-age=86400'; // 24 hours

            // Redirect to dashboard or the original requested page
            router.push(redirectTo);
        } catch (error) {
            console.error('Login error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center space-y-2">
                <div className="flex items-center justify-center gap-2 mb-4">
                    <Activity className="h-8 w-8 text-primary" />
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        FitTracker
                    </h1>
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Welcome back</h2>
                <p className="text-gray-600">
                    Sign in to continue your fitness journey
                </p>
            </div>

            {/* Login Form */}
            <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                            {/* Email */}
                            <FormInputWithLabel
                                name="email"
                                control={form.control}
                                label="Email"
                                type="email"
                                placeholder="john.doe@example.com"
                                icon={Mail}
                                required
                            />

                            {/* Password */}
                            <FormInputWithLabel
                                name="password"
                                control={form.control}
                                label="Password"
                                type="password"
                                placeholder="Enter your password"
                                icon={Lock}
                                required
                            />

                            {/* Remember Me */}
                            <FormField
                                control={form.control}
                                name="rememberMe"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                                        <FormControl>
                                            <Checkbox
                                                checked={field.value}
                                                onCheckedChange={field.onChange}
                                            />
                                        </FormControl>
                                        <FormLabel className="text-sm font-normal">
                                            Remember me
                                        </FormLabel>
                                    </FormItem>
                                )}
                            />

                            <Button type="submit" className="w-full" disabled={isSubmitting}>
                                {isSubmitting ? 'Signing in...' : 'Sign in'}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            {/* Footer */}
            <div className="text-center">
                <p className="text-gray-600">
                    Don&apos;t have an account?{' '}
                    <Link
                        href="/auth/register"
                        className="font-semibold text-primary hover:underline"
                    >
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <LoginForm />
        </Suspense>
    );
}
