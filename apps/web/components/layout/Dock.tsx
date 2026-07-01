'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone, Users, Zap, FileText, Calendar, Settings, Store, Cpu, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DockItem {
    icon: React.ReactNode;
    label: string;
    href?: string;
    onClick?: () => void;
}

const DOCK_ITEMS: DockItem[] = [
    { icon: <MessageCircle size={24} />, label: 'Chats', href: '/messages' },
    { icon: <Phone size={24} />, label: 'Appels', href: '/calls' },
    { icon: <Users size={24} />, label: 'Communautés', href: '/communities' },
    { icon: <Zap size={24} />, label: 'AI', href: '/ai' },
    { icon: <FileText size={24} />, label: 'Fichiers', href: '/files' },
    { icon: <Calendar size={24} />, label: 'Calendrier', href: '/calendar' },
    { icon: <Cpu size={24} />, label: 'Bots', href: '/bots' },
    { icon: <Sparkles size={24} />, label: 'Apps', href: '/apps' },
    { icon: <Settings size={24} />, label: 'Paramètres', href: '/settings' },
];

export const Dock = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <motion.div
            className="fixed left-8 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
        >
            {/* Dock Container */}
            <div className="rounded-full backdrop-blur-2xl border border-white/10 bg-white/5 p-3 shadow-2xl shadow-black/20">
                <div className="flex flex-col gap-2">
                    {DOCK_ITEMS.map((item, index) => (
                        <motion.div
                            key={index}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className="relative"
                        >
                            {/* Hover background */}
                            <AnimatePresence>
                                {hoveredIndex === index && (
                                    <motion.div
                                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 blur-lg"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        transition={{ duration: 0.2 }}
                                    />
                                )}
                            </AnimatePresence>

                            {/* Icon Button */}
                            <motion.button
                                className={cn(
                                    'relative w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200',
                                    'text-white/70 hover:text-white',
                                    'border border-transparent hover:border-white/20',
                                    'bg-white/0 hover:bg-white/5'
                                )}
                                whileHover={{ scale: 1.15, rotate: 5 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {item.icon}
                            </motion.button>

                            {/* Tooltip */}
                            <AnimatePresence>
                                {hoveredIndex === index && (
                                    <motion.div
                                        className="absolute left-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg backdrop-blur-xl border border-white/10 bg-white/5 text-white text-sm font-medium whitespace-nowrap"
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {item.label}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default Dock;
