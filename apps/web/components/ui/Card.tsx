'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

const Card = ({ className, children, ...props }: CardProps) => {
    return (
        <div className={cn('card', className)} {...props}>
            {children}
        </div>
    );
};

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

const CardHeader = ({ className, children, ...props }: CardHeaderProps) => {
    return (
        <div className={cn('px-6 py-4 border-b border-dark-100 dark:border-dark-700', className)} {...props}>
            {children}
        </div>
    );
};

interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

const CardBody = ({ className, children, ...props }: CardBodyProps) => {
    return (
        <div className={cn('px-6 py-4', className)} {...props}>
            {children}
        </div>
    );
};

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

const CardFooter = ({ className, children, ...props }: CardFooterProps) => {
    return (
        <div className={cn('px-6 py-4 border-t border-dark-100 dark:border-dark-700', className)} {...props}>
            {children}
        </div>
    );
};

export { Card, CardHeader, CardBody, CardFooter };
export type { CardProps, CardHeaderProps, CardBodyProps, CardFooterProps };
