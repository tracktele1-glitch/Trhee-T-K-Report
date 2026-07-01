'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
    size?: 'sm' | 'md';
    className?: string;
}

const Badge = ({ children, variant = 'primary', size = 'md', className }: BadgeProps) => {
    const variants = {
        primary: 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300',
        secondary: 'bg-dark-100 text-dark-700 dark:bg-dark-800 dark:text-dark-300',
        success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300',
        danger: 'bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300',
        warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300',
        info: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-300',
    };

    const sizes = {
        sm: 'px-2 py-0.5 text-xs rounded-md font-medium',
        md: 'px-3 py-1 text-sm rounded-lg font-medium',
    };

    return (
        <span className={cn(variants[variant], sizes[size], className)}>
            {children}
        </span>
    );
};

export { Badge, type BadgeProps };
