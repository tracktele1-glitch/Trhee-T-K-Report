'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Filter,
    Plus,
    Pin,
    Dot,
    Archive,
    Trash2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Chat {
    id: string;
    name: string;
    avatar: string;
    lastMessage: string;
    timestamp: string;
    unread: number;
    isPinned: boolean;
    isOnline: boolean;
    isTyping: boolean;
    type: 'direct' | 'group' | 'channel';
}

interface ChatListPanelProps {
    selectedChat?: string | null;
    onSelectChat?: (chatId: string) => void;
}

const MOCK_CHATS: Chat[] = [
    {
        id: '1',
        name: 'Jane Smith',
        avatar: 'JS',
        lastMessage: "Let's grab coffee later!",
        timestamp: '2m',
        unread: 0,
        isPinned: true,
        isOnline: true,
        isTyping: false,
        type: 'direct',
    },
    {
        id: '2',
        name: 'Development Team',
        avatar: 'DT',
        lastMessage: 'The deployment is ready for review',
        timestamp: '1h',
        unread: 3,
        isPinned: false,
        isOnline: true,
        isTyping: false,
        type: 'group',
    },
    {
        id: '3',
        name: 'Bob Wilson',
        avatar: 'BW',
        lastMessage: 'See you tomorrow at the meeting!',
        timestamp: '2h',
        unread: 1,
        isPinned: false,
        isOnline: false,
        isTyping: false,
        type: 'direct',
    },
    {
        id: '4',
        name: 'Design Team',
        avatar: 'DT',
        lastMessage: 'New mockups are ready',
        timestamp: '5h',
        unread: 0,
        isPinned: false,
        isOnline: true,
        isTyping: true,
        type: 'group',
    },
];

export const ChatListPanel: React.FC<ChatListPanelProps> = ({
    selectedChat,
    onSelectChat,
}) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterOpen, setFilterOpen] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState<'all' | 'unread' | 'pinned' | 'groups'>('all');

    const pinnedChats = MOCK_CHATS.filter((chat) => chat.isPinned);
    const filteredChats = MOCK_CHATS.filter((chat) => {
        const matchesSearch =
            chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());

        if (selectedFilter === 'all') return matchesSearch;
        if (selectedFilter === 'unread') return matchesSearch && chat.unread > 0;
        if (selectedFilter === 'pinned') return matchesSearch && chat.isPinned;
        if (selectedFilter === 'groups') return matchesSearch && chat.type !== 'direct';

        return matchesSearch;
    });

    const renderChatItem = (chat: Chat) => (
        <motion.button
            key={chat.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            whileHover={{ x: 4 }}
            onClick={() => onSelectChat?.(chat.id)}
            className={cn(
                'w-full flex items-center gap-3 px-4 py-3',
                'rounded-lg transition-all duration-200',
                'hover:bg-white/5 border border-transparent',
                selectedChat === chat.id
                    ? 'bg-white/10 border-white/20'
                    : 'bg-transparent border-white/0'
            )}
        >
            {/* Avatar */}
            <div className="relative flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white">
                    {chat.avatar}
                </div>
                {chat.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-[#0d1424]" />
                )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-white truncate">
                        {chat.name}
                    </h3>
                    {chat.isPinned && (
                        <Pin className="w-3 h-3 text-yellow-500 flex-shrink-0" />
                    )}
                </div>
                <p className="text-xs text-white/60 truncate">
                    {chat.isTyping ? (
                        <span className="text-purple-400">typing...</span>
                    ) : (
                        chat.lastMessage
                    )}
                </p>
            </div>

            {/* Right Section */}
            <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <span className="text-xs text-white/50">{chat.timestamp}</span>
                {chat.unread > 0 && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex items-center justify-center min-w-[20px] h-5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-xs font-bold text-white"
                    >
                        {chat.unread}
                    </motion.div>
                )}
            </div>
        </motion.button>
    );

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
                'flex flex-col h-full',
                'bg-white/[0.02] backdrop-blur-xl',
                'border-r border-white/10',
                'overflow-hidden'
            )}
            style={{ gridColumn: '2 / 3', gridRow: '1 / 2' }}
        >
            {/* Header */}
            <div className="flex-shrink-0 px-4 pt-6 pb-4 space-y-4">
                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                    <input
                        type="text"
                        placeholder="Chercher..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={cn(
                            'w-full bg-white/5 border border-white/10 rounded-lg',
                            'pl-9 pr-3 py-2 text-sm text-white',
                            'placeholder:text-white/40',
                            'focus:outline-none focus:bg-white/10 focus:border-white/20',
                            'transition-all duration-200'
                        )}
                    />
                </div>

                {/* Filters & Actions */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilterOpen(!filterOpen)}
                            className={cn(
                                'p-2 rounded-lg',
                                'bg-white/5 hover:bg-white/10 border border-white/10',
                                'transition-all duration-200'
                            )}
                        >
                            <Filter className="w-4 h-4 text-white/70" />
                        </motion.button>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={cn(
                            'p-2 rounded-lg',
                            'bg-white/5 hover:bg-white/10 border border-white/10',
                            'transition-all duration-200'
                        )}
                    >
                        <Plus className="w-4 h-4 text-white/70" />
                    </motion.button>
                </div>

                {/* Filter Tags */}
                <AnimatePresence>
                    {filterOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex flex-wrap gap-2"
                        >
                            {(['all', 'unread', 'pinned', 'groups'] as const).map((filter) => (
                                <motion.button
                                    key={filter}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setSelectedFilter(filter)}
                                    className={cn(
                                        'px-3 py-1 rounded-full text-xs font-medium',
                                        'transition-all duration-200',
                                        selectedFilter === filter
                                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                                            : 'bg-white/5 text-white/70 hover:bg-white/10'
                                    )}
                                >
                                    {filter === 'all' && 'Tous'}
                                    {filter === 'unread' && 'Non lus'}
                                    {filter === 'pinned' && 'Épinglés'}
                                    {filter === 'groups' && 'Groupes'}
                                </motion.button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Pinned Section */}
            {pinnedChats.length > 0 && selectedFilter !== 'unread' && (
                <div className="flex-shrink-0 px-4 py-3 border-b border-white/5">
                    <p className="text-xs font-semibold text-white/60 mb-2">ÉPINGLÉS</p>
                    <div className="space-y-1">
                        {pinnedChats.map(renderChatItem)}
                    </div>
                </div>
            )}

            {/* Chats List */}
            <div className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
                <AnimatePresence mode="popLayout">
                    {filteredChats.length > 0 ? (
                        <div className="px-2 space-y-1">
                            {filteredChats.map(renderChatItem)}
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex items-center justify-center h-32 text-center"
                        >
                            <p className="text-sm text-white/50">Aucune conversation</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};
