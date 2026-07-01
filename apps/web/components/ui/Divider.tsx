'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface DividerProps {
    orientation?: 'horizontal' | 'vertical';
    className?: string;
}

const Divider = ({ orientation = 'horizontal', className }: DividerProps) => {
    const styles = {
        horizontal: 'h-px w-full bg-dark-200 dark:bg-dark-700',
        vertical: 'w-px h-full bg-dark-200 dark:bg-dark-700',
    };

    return <div className={cn(styles[orientation], className)} />;
};

export { Divider, type DividerProps };
