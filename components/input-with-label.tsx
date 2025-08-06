'use client';

import { forwardRef, useState } from 'react';
import { FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { LucideIcon, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InputWithLabelProps {
    label: string;
    placeholder?: string;
    type?: string;
    icon?: LucideIcon;
    iconPosition?: 'left' | 'right';
    description?: string;
    className?: string;
    inputClassName?: string;
    disabled?: boolean;
    required?: boolean;
    min?: number;
    max?: number;
    step?: number;
    autoComplete?: string;
}

interface FormInputWithLabelProps extends InputWithLabelProps {
    name: string;
    control: any;
    fieldState?: any;
    field?: any;
}

// Standalone input component (for use outside forms)
export const InputWithLabel = forwardRef<HTMLInputElement, InputWithLabelProps>(
    ({
        label,
        placeholder,
        type = 'text',
        icon: Icon,
        iconPosition = 'left',
        description,
        className,
        inputClassName,
        disabled = false,
        required = false,
        min,
        max,
        step,
        autoComplete,
        ...props
    }, ref) => {
        return (
            <div className={cn("space-y-2", className)}>
                <label className="text-sm font-medium text-gray-700">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
                <div className="relative">
                    {Icon && iconPosition === 'left' && (
                        <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    )}
                    <Input
                        ref={ref}
                        type={type}
                        placeholder={placeholder}
                        disabled={disabled}
                        min={min}
                        max={max}
                        step={step}
                        autoComplete={autoComplete}
                        className={cn(
                            Icon && iconPosition === 'left' ? "pl-10" : "",
                            Icon && iconPosition === 'right' ? "pr-10" : "",
                            inputClassName
                        )}
                        {...props}
                    />
                    {Icon && iconPosition === 'right' && (
                        <Icon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    )}
                </div>
                {description && (
                    <p className="text-xs text-gray-500">{description}</p>
                )}
            </div>
        );
    }
);

InputWithLabel.displayName = 'InputWithLabel';

// Form field component (for use with react-hook-form)
export const FormInputWithLabel = ({
    name,
    control,
    label,
    placeholder,
    type = 'text',
    icon: Icon,
    iconPosition = 'left',
    description,
    className,
    inputClassName,
    disabled = false,
    required = false,
    min,
    max,
    step,
    autoComplete,
    ...props
}: FormInputWithLabelProps) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';

    return (
        <FormField
            control={control}
            name={name}
            render={({ field, fieldState }) => (
                <FormItem className={className}>
                    <FormLabel>
                        {label}
                        {required && <span className="text-red-500 ml-1">*</span>}
                    </FormLabel>
                    <FormControl>
                        <div className="relative">
                            {Icon && iconPosition === 'left' && (
                                <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            )}
                            <Input
                                type={isPassword ? (showPassword ? 'text' : 'password') : type}
                                placeholder={placeholder}
                                disabled={disabled}
                                min={min}
                                max={max}
                                step={step}
                                autoComplete={autoComplete}
                                className={cn(
                                    Icon && iconPosition === 'left' ? "pl-10" : "",
                                    (Icon && iconPosition === 'right') || isPassword ? "pr-10" : "",
                                    fieldState?.error && "border-red-500 focus:border-red-500 focus:ring-red-500",
                                    inputClassName
                                )}
                                {...field}
                                {...props}
                            />
                            {isPassword && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4 text-gray-400" />
                                    ) : (
                                        <Eye className="h-4 w-4 text-gray-400" />
                                    )}
                                </Button>
                            )}
                            {Icon && iconPosition === 'right' && !isPassword && (
                                <Icon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            )}
                        </div>
                    </FormControl>
                    {description && <FormDescription>{description}</FormDescription>}
                    <FormMessage />
                </FormItem>
            )}
        />
    );
}; 