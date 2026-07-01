'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Zap, Wifi, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

type ConnectionStatus = 'connected' | 'syncing' | 'offline';

export const StatusBar: React.FC = () => {
    const connectionStatus: ConnectionStatus = 'connected';
    const activeUsers = 1242;
    const currentTime = new Date().toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
    });

    const statusConfig: Record<ConnectionStatus, { color: string; text: string }> = {
        connected: { color: 'bg-green-500', text: 'Connecté' },
        syncing: { color: 'bg-yellow-500', text: 'Synchronisation...' },
        offline: { color: 'bg-red-500', text: 'Hors ligne' },
    };

    const statusStyle = statusConfig[connectionStatus];

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
                'flex items-center justify-between',
                'px-8 h-12',
                'bg-white/5 backdrop-blur-xl',
                'border-t border-white/10'
            )}
        >
            {/* Left - Status */}
            <div className="flex items-center gap-4">
                {/* Connection Status */}
                <div className="flex items-center gap-2">
                    <motion.div
                        animate={{
                            opacity: [1, 0.7, 1],
                        }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="flex items-center gap-1"
                    >
                        <div className={cn(
                            'w-2 h-2 rounded-full',
                            statusStyle.color
                        )} />
                        <span className="text-xs text-white/60">
                            {statusStyle.text}
                        </span>
                    </motion.div>
                </div>

                {/* Divider */}
                <div className="w-px h-4 bg-white/10" />

                {/* Active Users */}
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
                >
                    <Users className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-xs text-white/70">{activeUsers.toLocaleString('fr-FR')} actifs</span>
                </motion.div>

                {/* Divider */}
                <div className="w-px h-4 bg-white/10" />

                {/* Server Status */}
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
                >
                    <Zap className="w-3.5 h-3.5 text-purple-400" />
                    <span className="text-xs text-white/70">Optimal</span>
                </motion.div>
            </div>

            {/* Center - Info */}
            <div className="text-xs text-white/50">
                Tchat Engine v2.1.0 • Powered by Next.js 14
            </div>

            {/* Right - Time & More */}
            <div className="flex items-center gap-4">
                {/* Divider */}
                <div className="w-px h-4 bg-white/10" />

                {/* Current Time */}
                <div className="flex items-center gap-2 px-2 py-1 rounded-lg bg-white/5">
                    <Clock className="w-3.5 h-3.5 text-white/50" />
                    <span className="text-xs text-white/60 font-mono">{currentTime}</span>
                </div>

                {/* Connection Speed */}
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
                >
                    <Wifi className="w-3.5 h-3.5 text-green-400" />
                    <span className="text-xs text-white/60">45ms</span>
                </motion.div>
            </div>
        </motion.div>
    );
};
