'use client';

import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, icon, iconPosition = 'left', className, ...props }, ref) => {
        return (
            <div className="w-full">
                {label && (
                    <label className="block text-sm font-medium text-dark-900 dark:text-dark-50 mb-2">
                        {label}
                    </label>
                )}
                <div className="relative">
                    {icon && iconPosition === 'left' && (
                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-400 dark:text-dark-500">
                            {icon}
                        </div>
                    )}
                    <input
                        ref={ref}
                        className={cn(
                            'input-base',
                            icon && iconPosition === 'left' && 'pl-10',
                            icon && iconPosition === 'right' && 'pr-10',
                            error && 'border-rose-500 focus:ring-rose-500',
                            className
                        )}
                        {...props}
                    />
                    {icon && iconPosition === 'right' && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-dark-400 dark:text-dark-500">
                            {icon}
                        </div>
                    )}
                </div>
                {error && <p className="text-sm text-rose-500 mt-1">{error}</p>}
            </div>
        );
    }
);

Input.displayName = 'Input';

export { Input, type InputProps };
