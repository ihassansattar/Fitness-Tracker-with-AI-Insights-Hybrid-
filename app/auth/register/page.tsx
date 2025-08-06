'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Activity, Mail, Lock, User } from 'lucide-react';
import { FormInputWithLabel } from '@/components/input-with-label';
import { FormDatePicker } from '@/components/ui/date-picker';
import Link from 'next/link';
import { registerSchema } from '@/lib/zod';

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            confirmPassword: '',
            dateOfBirth: undefined,
            acceptTerms: false,
        },
    });

    const handleSubmit = async (data: RegisterFormData) => {
        setIsSubmitting(true);
        try {
            // TODO: Implement actual registration logic with your backend
            console.log('Register data:', data);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Set authentication cookie (for demo purposes)
            document.cookie = 'demo-auth=true; path=/; max-age=86400'; // 24 hours

            // Redirect to dashboard
            window.location.href = '/dashboard';
        } catch (error) {
            console.error('Registration error:', error);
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
                <h2 className="text-3xl font-bold text-gray-900">Create your account</h2>
                <p className="text-gray-600">
                    Start your fitness journey today
                </p>
            </div>

            {/* Register Form */}
            <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                            {/* Name Fields */}
                            <div className="grid grid-cols-2 gap-4">
                                <FormInputWithLabel
                                    name="firstName"
                                    control={form.control}
                                    label="First Name"
                                    placeholder="John"
                                    icon={User}
                                    required
                                />

                                <FormInputWithLabel
                                    name="lastName"
                                    control={form.control}
                                    label="Last Name"
                                    placeholder="Doe"
                                    required
                                />
                            </div>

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

                            {/* Date of Birth */}
                            <FormDatePicker
                                name="dateOfBirth"
                                control={form.control}
                                label="Date of Birth"
                                placeholder="Select your date of birth"
                                fromYear={1900}
                                toYear={new Date().getFullYear() - 7}
                                required
                                captionLayout='dropdown'
                            />

                            {/* Password */}
                            <FormInputWithLabel
                                name="password"
                                control={form.control}
                                label="Password"
                                type="password"
                                placeholder="Create a strong password"
                                icon={Lock}
                                required
                            />

                            {/* Confirm Password */}
                            <FormInputWithLabel
                                name="confirmPassword"
                                control={form.control}
                                label="Confirm Password"
                                type="password"
                                placeholder="Confirm your password"
                                icon={Lock}
                                required
                            />

                            {/* Terms and Newsletter */}
                            <div className="space-y-3">
                                <FormField
                                    control={form.control}
                                    name="acceptTerms"
                                    render={({ field, fieldState }) => (
                                        <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                                            <FormControl>
                                                <Checkbox
                                                    checked={field.value}
                                                    onCheckedChange={field.onChange}
                                                />
                                            </FormControl>
                                            <div className="space-y-1 leading-none">
                                                <FormLabel className="text-sm font-normal">
                                                    I agree to the{' '}
                                                    <Link href="/" className="px-0 text-sm h-auto hover:underline">
                                                        Terms of Service
                                                    </Link>{' '}
                                                    and{' '}
                                                    <Link href="/" className="px-0 text-sm h-auto hover:underline">
                                                        Privacy Policy
                                                    </Link>
                                                </FormLabel>
                                                {fieldState.error && (
                                                    <p className="text-sm text-red-500">{fieldState.error.message}</p>
                                                )}
                                            </div>
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <Button type="submit" className="w-full" disabled={isSubmitting}>
                                {isSubmitting ? 'Creating account...' : 'Create account'}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            {/* Footer */}
            <div className="text-center">
                <p className="text-gray-600">
                    Already have an account?{' '}
                    <Link
                        href="/auth/login"
                        className="font-semibold text-primary hover:underline"
                    >
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
} 