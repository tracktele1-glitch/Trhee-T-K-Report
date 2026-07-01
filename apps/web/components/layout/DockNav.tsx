'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Home,
    MessageCircle,
    Phone,
    Users,
    Calendar,
    FileText,
    Bot,
    Zap,
    Settings,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface DockNavProps {
    selectedChat?: string | null;
    onSelectChat?: (chatId: string) => void;
}

interface NavItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    color: string;
}

const NAV_ITEMS: NavItem[] = [
    { id: 'home', label: 'Accueil', icon: <Home className="w-5 h-5" />, color: 'from-blue-500 to-blue-600' },
    { id: 'chats', label: 'Messages', icon: <MessageCircle className="w-5 h-5" />, color: 'from-purple-500 to-purple-600' },
    { id: 'calls', label: 'Appels', icon: <Phone className="w-5 h-5" />, color: 'from-green-500 to-green-600' },
    { id: 'communities', label: 'Communautés', icon: <Users className="w-5 h-5" />, color: 'from-pink-500 to-pink-600' },
    { id: 'calendar', label: 'Calendrier', icon: <Calendar className="w-5 h-5" />, color: 'from-orange-500 to-orange-600' },
    { id: 'files', label: 'Fichiers', icon: <FileText className="w-5 h-5" />, color: 'from-cyan-500 to-cyan-600' },
    { id: 'bots', label: 'Bots', icon: <Bot className="w-5 h-5" />, color: 'from-indigo-500 to-indigo-600' },
    { id: 'apps', label: 'Apps', icon: <Zap className="w-5 h-5" />, color: 'from-yellow-500 to-yellow-600' },
    { id: 'settings', label: 'Paramètres', icon: <Settings className="w-5 h-5" />, color: 'from-gray-500 to-gray-600' },
];

export const Dock: React.FC<DockNavProps> = ({ selectedChat, onSelectChat }) => {
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);

    return (
        <motion.nav
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
                'flex flex-col items-center justify-center gap-4 py-8 px-3',
                'bg-white/[0.02] backdrop-blur-xl',
                'border-r border-white/10',
                'overflow-hidden'
            )}
            style={{ gridColumn: '1 / 2', gridRow: '1 / 2' }}
        >
            <motion.div
                className="flex flex-col items-center gap-4"
            >
                {NAV_ITEMS.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        onHoverStart={() => setHoveredItem(item.id)}
                        onHoverEnd={() => setHoveredItem(null)}
                        className="relative group"
                    >
                        {/* Glowing indicator for selected item */}
                        <motion.div
                            animate={
                                selectedChat === item.id
                                    ? { opacity: 1, scale: 1 }
                                    : { opacity: 0, scale: 0 }
                            }
                            className={cn(
                                'absolute inset-0 rounded-xl',
                                `bg-gradient-to-br ${item.color}`,
                                'blur-lg'
                            )}
                        />

                        {/* Icon Button */}
                        <motion.button
                            whileHover={{ scale: 1.1, y: -4 }}
                            whileTap={{ scale: 0.95 }}
                            className={cn(
                                'relative w-12 h-12 rounded-xl',
                                'flex items-center justify-center',
                                'transition-all duration-200',
                                'border border-white/10',
                                selectedChat === item.id
                                    ? `bg-gradient-to-br ${item.color} border-white/30`
                                    : 'bg-white/5 hover:bg-white/10 hover:border-white/20'
                            )}
                            onClick={() => onSelectChat?.(item.id)}
                        >
                            <motion.div
                                animate={hoveredItem === item.id ? { rotate: 10 } : { rotate: 0 }}
                                className={cn(
                                    'text-white/70 transition-colors duration-200',
                                    selectedChat === item.id && 'text-white'
                                )}
                            >
                                {item.icon}
                            </motion.div>
                        </motion.button>

                        {/* Hover Label */}
                        <motion.div
                            initial={{ opacity: 0, x: 10 }}
                            animate={hoveredItem === item.id ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-full ml-2 top-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none z-50"
                        >
                            <div className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-xl border border-white/20 text-xs font-medium text-white">
                                {item.label}
                            </div>
                        </motion.div>
                    </motion.div>
                ))}
            </motion.div>
        </motion.nav>
    );
};
