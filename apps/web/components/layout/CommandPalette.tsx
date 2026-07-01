'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, MessageCircle, Users, Zap, FileText, Command } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CommandPaletteProps {
    isOpen?: boolean;
    onClose?: () => void;
}

interface SearchResult {
    category: 'users' | 'messages' | 'chats' | 'commands' | 'bots';
    title: string;
    description?: string;
    icon: React.ReactNode;
}

const SEARCH_RESULTS: SearchResult[] = [
    { category: 'chats', title: 'Nouveau chat', description: 'Démarrer une conversation', icon: <MessageCircle size={16} /> },
    { category: 'users', title: 'Jane Smith', description: '@jane_smith', icon: <Users size={16} /> },
    { category: 'users', title: 'Bob Wilson', description: '@bob_wilson', icon: <Users size={16} /> },
    { category: 'messages', title: 'Messages non lus', description: 'Afficher les messages non lus', icon: <Search size={16} /> },
    { category: 'bots', title: 'Bot IA', description: 'Assistant IA personnel', icon: <Zap size={16} /> },
    { category: 'commands', title: 'Paramètres', description: 'Ouvrir les paramètres', icon: <FileText size={16} /> },
];

export const CommandPalette = ({ isOpen: initialOpen = false, onClose }: CommandPaletteProps) => {
    const [isOpen, setIsOpen] = useState(initialOpen);
    const [search, setSearch] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);

    const filteredResults = SEARCH_RESULTS.filter((result) =>
        result.title.toLowerCase().includes(search.toLowerCase()) ||
        result.description?.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsOpen(!isOpen);
            }
            if (isOpen) {
                if (e.key === 'Escape') {
                    setIsOpen(false);
                }
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setSelectedIndex((prev) => (prev + 1) % filteredResults.length);
                }
                if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setSelectedIndex((prev) => (prev - 1 + filteredResults.length) % filteredResults.length);
                }
                if (e.key === 'Enter') {
                    e.preventDefault();
                    // Handle selection
                    setIsOpen(false);
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, filteredResults.length]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Command Palette */}
                    <motion.div
                        className="fixed top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl z-50"
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        transition={{ duration: 0.2, type: 'spring' }}
                    >
                        <div className="rounded-2xl backdrop-blur-2xl border border-white/20 bg-white/10 shadow-2xl shadow-black/40 overflow-hidden">
                            {/* Search Input */}
                            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
                                <Search size={20} className="text-white/50" />
                                <input
                                    type="text"
                                    placeholder="Rechercher messages, utilisateurs, commandes..."
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setSelectedIndex(0);
                                    }}
                                    autoFocus
                                    className="flex-1 bg-transparent text-white placeholder-white/40 outline-none text-base"
                                />
                                <div className="flex items-center gap-1 text-xs text-white/40 font-medium">
                                    <Command size={14} />
                                    <span>K</span>
                                </div>
                            </div>

                            {/* Results */}
                            <div className="max-h-96 overflow-y-auto">
                                {filteredResults.length === 0 ? (
                                    <div className="px-5 py-12 text-center">
                                        <p className="text-white/50 text-sm">Aucun résultat trouvé</p>
                                    </div>
                                ) : (
                                    <div className="p-2">
                                        {filteredResults.map((result, index) => (
                                            <motion.button
                                                key={index}
                                                className={cn(
                                                    'w-full px-4 py-3 rounded-lg flex items-center gap-3 transition-all text-left',
                                                    selectedIndex === index
                                                        ? 'bg-white/20 border border-white/30'
                                                        : 'hover:bg-white/10 border border-transparent'
                                                )}
                                                onClick={() => setIsOpen(false)}
                                                onMouseEnter={() => setSelectedIndex(index)}
                                            >
                                                <span className="text-white/70">{result.icon}</span>
                                                <div className="flex-1">
                                                    <p className="text-white text-sm font-medium">{result.title}</p>
                                                    {result.description && (
                                                        <p className="text-white/50 text-xs">{result.description}</p>
                                                    )}
                                                </div>
                                            </motion.button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="px-5 py-3 border-t border-white/10 flex items-center justify-between text-xs text-white/40">
                                <div className="flex gap-2">
                                    <kbd className="px-2 py-1 rounded bg-white/10 border border-white/20">↑↓</kbd>
                                    <span>Naviguer</span>
                                </div>
                                <div className="flex gap-2">
                                    <kbd className="px-2 py-1 rounded bg-white/10 border border-white/20">Entrée</kbd>
                                    <span>Sélectionner</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CommandPalette;
