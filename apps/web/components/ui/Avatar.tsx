'use client';

import React from 'react';
import Image from 'next/image';
import { cn, getInitials, stringToColor } from '@/lib/utils';

interface AvatarProps {
    src?: string;
    alt: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
    online?: boolean;
}

const Avatar = ({ src, alt, size = 'md', className, online }: AvatarProps) => {
    const sizes = {
        xs: 'w-6 h-6 text-xs',
        sm: 'w-8 h-8 text-sm',
        md: 'w-10 h-10 text-base',
        lg: 'w-12 h-12 text-lg',
        xl: 'w-16 h-16 text-2xl',
    };

    const initials = getInitials(alt);
    const bgColor = stringToColor(alt);

    return (
        <div className={cn('relative flex-shrink-0', className)}>
            <div
                className={cn(
                    'flex items-center justify-center rounded-full font-semibold text-white overflow-hidden',
                    sizes[size]
                )}
                style={{ backgroundColor: bgColor }}
            >
                {src ? (
                    <Image
                        src={src}
                        alt={alt}
                        fill
                        className="object-cover"
                        sizes={size === 'xs' ? '24px' : size === 'sm' ? '32px' : size === 'md' ? '40px' : size === 'lg' ? '48px' : '64px'}
                    />
                ) : (
                    initials
                )}
            </div>
            {online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white dark:border-dark-800" />
            )}
        </div>
    );
};

export { Avatar, type AvatarProps };
