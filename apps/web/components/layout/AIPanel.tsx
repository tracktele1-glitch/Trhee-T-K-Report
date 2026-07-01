'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Sparkles, Search, MessageSquare, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AIPanelProps {
    isOpen?: boolean;
    onClose?: () => void;
}

export const AIPanel = ({ isOpen = true, onClose }: AIPanelProps) => {
    const [activeTab, setActiveTab] = useState<'chat' | 'tools'>('chat');

    const aiFeatures = [
        { icon: <MessageSquare size={16} />, label: 'Résumer', color: 'from-blue-500/20 to-cyan-500/20' },
        { icon: <Search size={16} />, label: 'Rechercher', color: 'from-purple-500/20 to-pink-500/20' },
        { icon: <Sparkles size={16} />, label: 'Générer', color: 'from-emerald-500/20 to-teal-500/20' },
        { icon: <Zap size={16} />, label: 'Traduire', color: 'from-yellow-500/20 to-orange-500/20' },
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed right-0 top-0 h-screen w-96 z-40 flex"
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 100 }}
                    transition={{ duration: 0.4, type: 'spring', stiffness: 100 }}
                >
                    {/* Separator */}
                    <div className="w-px bg-gradient-to-b from-white/0 via-white/10 to-white/0" />

                    {/* Panel Content */}
                    <div className="flex-1 backdrop-blur-2xl border-l border-white/10 bg-gradient-to-b from-white/5 to-white/0 p-6 overflow-y-auto">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                                    <Sparkles size={16} className="text-white" />
                                </div>
                                <h2 className="text-white font-semibold">Assistant IA</h2>
                            </div>
                            <motion.button
                                onClick={onClose}
                                className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <ChevronLeft size={20} className="text-white/70" />
                            </motion.button>
                        </div>

                        {/* Tabs */}
                        <div className="flex gap-2 mb-6 bg-white/5 p-1 rounded-lg border border-white/10">
                            {['chat', 'tools'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab as 'chat' | 'tools')}
                                    className={cn(
                                        'flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all',
                                        activeTab === tab
                                            ? 'bg-white/10 text-white'
                                            : 'text-white/50 hover:text-white/70'
                                    )}
                                >
                                    {tab === 'chat' ? 'Chat' : 'Outils'}
                                </button>
                            ))}
                        </div>

                        {/* Quick Actions */}
                        <div className="space-y-3 mb-8">
                            <p className="text-xs font-semibold text-white/50 uppercase tracking-wide">Actions rapides</p>
                            {aiFeatures.map((feature, index) => (
                                <motion.button
                                    key={index}
                                    className={cn(
                                        'w-full px-4 py-3 rounded-xl backdrop-blur-lg border border-white/10',
                                        'bg-gradient-to-r flex items-center gap-3',
                                        'hover:border-white/20 transition-all',
                                        feature.color
                                    )}
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <span className="text-white/70">{feature.icon}</span>
                                    <span className="text-white/80 text-sm font-medium">{feature.label}</span>
                                </motion.button>
                            ))}
                        </div>

                        {/* Chat Area */}
                        <div className="space-y-4">
                            <p className="text-xs font-semibold text-white/50 uppercase tracking-wide">Suggestions</p>
                            <div className="space-y-2">
                                {[
                                    'Résumer cette conversation',
                                    'Proposer des réponses',
                                    'Chercher dans les messages',
                                    'Générer une notification',
                                ].map((suggestion, index) => (
                                    <motion.div
                                        key={index}
                                        className="p-3 rounded-lg bg-white/5 border border-white/10 text-white/70 text-sm hover:bg-white/10 hover:text-white/90 cursor-pointer transition-all"
                                        whileHover={{ x: 4 }}
                                    >
                                        {suggestion}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default AIPanel;
