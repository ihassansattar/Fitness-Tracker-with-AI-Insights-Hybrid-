"use client"

import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

interface DatePickerProps {
    date?: Date;
    onDateChange?: (date: Date | undefined) => void;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
    fromYear?: number;
    toYear?: number;
    captionLayout?: "dropdown" | "label" | "dropdown-months" | "dropdown-years";
}

interface FormDatePickerProps extends DatePickerProps {
    name: string;
    control: any;
    label?: string;
    required?: boolean;
}

export function DatePicker({
    date,
    onDateChange,
    placeholder = "Pick a date",
    disabled = false,
    className,
    fromYear,
    toYear,
    captionLayout = "dropdown",
}: DatePickerProps) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    className={cn(
                        "w-full justify-start text-left font-normal",
                        !date && "text-muted-foreground",
                        className
                    )}
                    disabled={disabled}
                >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : placeholder}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(selectedDate) => {
                        console.log('Date selected:', selectedDate); // Debug log
                        onDateChange?.(selectedDate);
                    }}
                    disabled={(date) => {
                        if (fromYear && date.getFullYear() < fromYear) return true;
                        if (toYear && date.getFullYear() > toYear) return true;
                        return false;
                    }}
                    captionLayout={captionLayout}
                />
            </PopoverContent>
        </Popover>
    );
}

export function FormDatePicker({
    name,
    control,
    label,
    placeholder = "Pick a date",
    disabled = false,
    className,
    fromYear,
    toYear,
    required = false,
    captionLayout = "dropdown",
}: FormDatePickerProps) {
    return (
        <FormField
            control={control}
            name={name}
            render={({ field, fieldState }) => (
                <FormItem className={className}>
                    {label && (
                        <FormLabel>
                            {label}
                            {required && <span className="text-red-500 ml-1">*</span>}
                        </FormLabel>
                    )}
                    <FormControl>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    className={cn(
                                        "w-full pl-3 text-left font-normal",
                                        !field.value && "text-muted-foreground",
                                        fieldState?.error && "border-red-500 focus:border-red-500 focus:ring-red-500"
                                    )}
                                    disabled={disabled}
                                >
                                    {field.value ? (
                                        format(field.value, "PPP")
                                    ) : (
                                        <span>{placeholder}</span>
                                    )}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={(selectedDate) => {
                                        console.log('Form date selected:', selectedDate); // Debug log
                                        field.onChange(selectedDate);
                                    }}
                                    disabled={(date) => {
                                        if (fromYear && date.getFullYear() < fromYear) return true;
                                        if (toYear && date.getFullYear() > toYear) return true;
                                        return false;
                                    }}
                                    captionLayout={captionLayout}
                                />
                            </PopoverContent>
                        </Popover>
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
    );
}
