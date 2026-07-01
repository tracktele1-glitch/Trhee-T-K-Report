'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    ChevronLeft,
    Sparkles,
    FileIcon,
    Pin,
    CheckSquare,
    Calendar,
    Image,
    Users,
    Send,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface RightPanelProps {
    onClose?: () => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({ onClose }) => {
    const [activeTab, setActiveTab] = useState<'chat' | 'tools'>('chat');
    const [message, setMessage] = useState('');

    const tabs = [
        { id: 'chat', label: 'Chat', icon: '💬' },
        { id: 'tools', label: 'Outils', icon: '🛠️' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className={cn(
                'flex flex-col h-full',
                'bg-white/[0.02] backdrop-blur-xl',
                'border-l border-white/10',
                'overflow-hidden'
            )}
            style={{ gridColumn: '4 / 5', gridRow: '1 / 2' }}
        >
            {/* Header */}
            <div className="flex-shrink-0 px-4 py-4 border-b border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-purple-400" />
                        <h2 className="text-base font-semibold text-white">Assistant IA</h2>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onClose}
                        className="p-1 hover:bg-white/10 rounded-lg transition-all"
                    >
                        <ChevronLeft className="w-5 h-5 text-white/70" />
                    </motion.button>
                </div>

                {/* Tabs */}
                <div className="flex gap-2">
                    {tabs.map((tab) => (
                        <motion.button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as 'chat' | 'tools')}
                            className={cn(
                                'flex-1 px-3 py-2 rounded-lg text-sm font-medium',
                                'transition-all duration-200',
                                activeTab === tab.id
                                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                            )}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {tab.label}
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                {activeTab === 'chat' ? (
                    <>
                        {/* Quick Actions */}
                        <div>
                            <p className="text-xs font-semibold text-white/60 mb-3 uppercase">Actions rapides</p>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    { label: 'Résumer', icon: '📝' },
                                    { label: 'Rechercher', icon: '🔍' },
                                    { label: 'Générer', icon: '✨' },
                                    { label: 'Traduire', icon: '🌐' },
                                ].map((action) => (
                                    <motion.button
                                        key={action.label}
                                        whileHover={{ scale: 1.05, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={cn(
                                            'px-3 py-2 rounded-lg text-xs font-medium',
                                            'bg-gradient-to-br from-blue-500/20 to-purple-500/20',
                                            'border border-blue-500/30',
                                            'text-white/90 hover:text-white',
                                            'transition-all duration-200'
                                        )}
                                    >
                                        <span className="mr-1">{action.icon}</span>
                                        {action.label}
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        {/* Suggestions */}
                        <div>
                            <p className="text-xs font-semibold text-white/60 mb-3 uppercase">Suggestions</p>
                            <div className="space-y-2">
                                {[
                                    'Résumer cette conversation',
                                    'Proposer des réponses',
                                    'Chercher dans les messages',
                                    'Générer une notification',
                                ].map((suggestion) => (
                                    <motion.button
                                        key={suggestion}
                                        whileHover={{ x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                        className={cn(
                                            'w-full text-left px-3 py-2 rounded-lg text-sm',
                                            'bg-white/5 hover:bg-white/10',
                                            'text-white/70 hover:text-white/90',
                                            'border border-white/10 hover:border-white/20',
                                            'transition-all duration-200'
                                        )}
                                    >
                                        {suggestion}
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        {/* Tools */}
                        <div className="space-y-3">
                            {[
                                { icon: FileIcon, label: 'Fichiers partagés', count: 12 },
                                { icon: Pin, label: 'Messages épinglés', count: 5 },
                                { icon: CheckSquare, label: 'Tâches', count: 3 },
                                { icon: Calendar, label: 'Calendrier', count: 2 },
                                { icon: Image, label: 'Galerie média', count: 8 },
                                { icon: Users, label: 'Membres', count: 4 },
                            ].map((tool) => {
                                const Icon = tool.icon;
                                return (
                                    <motion.button
                                        key={tool.label}
                                        whileHover={{ scale: 1.02, x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                        className={cn(
                                            'w-full flex items-center justify-between',
                                            'px-3 py-3 rounded-lg',
                                            'bg-white/5 hover:bg-white/10 border border-white/10',
                                            'transition-all duration-200'
                                        )}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Icon className="w-4 h-4 text-purple-400" />
                                            <span className="text-sm text-white/90">{tool.label}</span>
                                        </div>
                                        <span className="text-xs font-medium text-white/60 bg-white/5 px-2 py-1 rounded">
                                            {tool.count}
                                        </span>
                                    </motion.button>
                                );
                            })}
                        </div>
                    </>
                )}
            </div>

            {/* Input */}
            {activeTab === 'chat' && (
                <div className="flex-shrink-0 px-4 py-4 border-t border-white/10">
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Envoyer un message..."
                            className={cn(
                                'flex-1 bg-white/5 border border-white/10 rounded-lg',
                                'px-3 py-2 text-sm text-white',
                                'placeholder:text-white/40',
                                'focus:outline-none focus:bg-white/10 focus:border-white/20',
                                'transition-all duration-200'
                            )}
                        />
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className={cn(
                                'p-2 rounded-lg',
                                'bg-gradient-to-r from-blue-500 to-purple-600',
                                'hover:from-blue-600 hover:to-purple-700',
                                'transition-all duration-200'
                            )}
                        >
                            <Send className="w-4 h-4 text-white" />
                        </motion.button>
                    </div>
                </div>
            )}
        </motion.div>
    );
};
