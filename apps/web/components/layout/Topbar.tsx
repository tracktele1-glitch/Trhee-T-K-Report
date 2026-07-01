'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Search,
    Bell,
    Phone,
    Sparkles,
    Settings,
    ChevronDown,
    Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface TopbarProps {
    onAIToggle?: () => void;
    onSearchChange?: (query: string) => void;
    onNotificationClick?: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({
    onAIToggle,
    onSearchChange,
    onNotificationClick
}) => {
    const [searchFocus, setSearchFocus] = useState(false);
    const [notificationOpen, setNotificationOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
                'sticky top-0 z-50',
                'h-18 border-b border-white/10',
                'bg-white/5 backdrop-blur-2xl',
                'flex items-center justify-between',
                'px-8 gap-8'
            )}
        >
            {/* Left Section - Logo */}
            <div className="flex items-center gap-3 min-w-max">
                <motion.div
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600"
                >
                    <Zap className="w-5 h-5 text-white" />
                </motion.div>
                <div>
                    <h1 className="text-base font-bold text-white">Tchat Engine</h1>
                    <p className="text-xs text-white/60">Professional</p>
                </div>
            </div>

            {/* Center Section - Search */}
            <div className="flex-1 max-w-2xl">
                <motion.div
                    animate={searchFocus ? { scale: 1.02 } : { scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                        'relative flex items-center gap-3',
                        'px-4 h-10 rounded-xl',
                        'bg-white/5 border border-white/10',
                        'backdrop-blur-xl',
                        'transition-all duration-200',
                        searchFocus && 'bg-white/10 border-white/20 shadow-lg shadow-blue-500/20'
                    )}
                >
                    <Search className="w-4 h-4 text-white/50" />
                    <input
                        type="text"
                        placeholder="Rechercher des messages, contacts..."
                        onChange={(e) => onSearchChange?.(e.target.value)}
                        onFocus={() => setSearchFocus(true)}
                        onBlur={() => setSearchFocus(false)}
                        className={cn(
                            'flex-1 bg-transparent text-sm text-white',
                            'placeholder:text-white/40',
                            'border-none outline-none'
                        )}
                    />
                    <kbd className="hidden md:block text-xs px-2 py-1 rounded text-white/50 bg-white/5">
                        ⌘K
                    </kbd>
                </motion.div>
            </div>

            {/* Right Section - Actions */}
            <div className="flex items-center gap-3 min-w-max">
                {/* Notifications */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                        setNotificationOpen(!notificationOpen);
                        onNotificationClick?.();
                    }}
                    className={cn(
                        'relative w-10 h-10 rounded-lg',
                        'flex items-center justify-center',
                        'bg-white/5 hover:bg-white/10 border border-white/10',
                        'transition-all duration-200'
                    )}
                >
                    <Bell className="w-5 h-5 text-white/70" />
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
                </motion.button>

                {/* Calls */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                        'w-10 h-10 rounded-lg',
                        'flex items-center justify-center',
                        'bg-white/5 hover:bg-white/10 border border-white/10',
                        'transition-all duration-200'
                    )}
                >
                    <Phone className="w-5 h-5 text-white/70" />
                </motion.button>

                {/* AI */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onAIToggle}
                    className={cn(
                        'w-10 h-10 rounded-lg',
                        'flex items-center justify-center',
                        'bg-gradient-to-br from-purple-500/20 to-blue-500/20',
                        'hover:from-purple-500/30 hover:to-blue-500/30',
                        'border border-purple-500/20',
                        'transition-all duration-200'
                    )}
                >
                    <Sparkles className="w-5 h-5 text-purple-400" />
                </motion.button>

                {/* Settings */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                        'w-10 h-10 rounded-lg',
                        'flex items-center justify-center',
                        'bg-white/5 hover:bg-white/10 border border-white/10',
                        'transition-all duration-200'
                    )}
                >
                    <Settings className="w-5 h-5 text-white/70" />
                </motion.button>

                {/* Divider */}
                <div className="w-px h-6 bg-white/10" />

                {/* User Avatar */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                        'flex items-center gap-2',
                        'px-3 h-10 rounded-lg',
                        'bg-white/5 hover:bg-white/10 border border-white/10',
                        'transition-all duration-200'
                    )}
                >
                    <div className="flex items-center justify-center w-6 h-6 rounded-md bg-gradient-to-br from-blue-500 to-purple-600">
                        <span className="text-xs font-bold text-white">A</span>
                    </div>
                    <span className="text-sm text-white/70">Admin</span>
                    <ChevronDown className="w-4 h-4 text-white/50" />
                </motion.button>
            </div>
        </motion.div>
    );
};
