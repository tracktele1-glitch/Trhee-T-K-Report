'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface FloatingCardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    hoverEffect?: 'lift' | 'glow' | 'scale' | 'none';
    animate?: boolean;
}

export const FloatingCard = ({
    children,
    className,
    onClick,
    hoverEffect = 'lift',
    animate = true,
}: FloatingCardProps) => {
    const hoverVariants = {
        lift: { y: -8, boxShadow: '0 20px 40px rgba(147, 112, 219, 0.15)' },
        glow: { boxShadow: '0 0 30px rgba(147, 112, 219, 0.3)' },
        scale: { scale: 1.02 },
        none: {},
    };

    return (
        <motion.div
            className={cn(
                'relative rounded-3xl backdrop-blur-xl border border-white/10 bg-white/5 p-6 transition-all duration-300 cursor-pointer overflow-hidden',
                'shadow-lg shadow-black/20',
                className
            )}
            onClick={onClick}
            whileHover={animate ? hoverVariants[hoverEffect] : {}}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
        >
            {/* Gradient background layer */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content */}
            <div className="relative z-10">{children}</div>
        </motion.div>
    );
};

export default FloatingCard;
