'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Pin, Trash2, VolumeX, Volume2 } from 'lucide-react';
import { cn, formatTime, truncate } from '@/lib/utils';
import { Avatar, Input } from '@/components/ui';
import type { Chat } from '@/types';

interface ChatListProps {
    chats: Chat[];
    selectedChatId?: string;
    onSelectChat?: (chatId: string) => void;
    onDeleteChat?: (chatId: string) => void;
    onToggleMute?: (chatId: string) => void;
    onTogglePin?: (chatId: string) => void;
}

const ChatList = ({
    chats,
    selectedChatId,
    onSelectChat,
    onDeleteChat,
    onToggleMute,
    onTogglePin,
}: ChatListProps) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    const filteredChats = chats.filter((chat) =>
        (chat.title || chat.members[0]?.displayName || '')
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
    );

    const pinnedChats = filteredChats.filter((chat) => chat.isPinned);
    const otherChats = filteredChats.filter((chat) => !chat.isPinned);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.06,
                delayChildren: 0.1,
                type: 'spring',
                stiffness: 60,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20, scale: 0.95 },
        visible: {
            opacity: 1,
            x: 0,
            scale: 1,
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 15,
            },
        },
    };

    const renderChatItem = (chat: Chat) => {
        const isHovered = hoveredId === chat.id;

        return (
            <motion.div
                key={chat.id}
                className="group relative px-2"
                onMouseEnter={() => setHoveredId(chat.id)}
                onMouseLeave={() => setHoveredId(null)}
                variants={itemVariants}
            >
                <button
                    type="button"
                    className={cn(
                        'w-full text-left flex items-center gap-3 p-3 rounded-xl transition-all duration-250 group/chat',
                        selectedChatId === chat.id
                            ? 'bg-primary-500/20 border border-primary-500/60 shadow-md shadow-primary-500/10'
                            : 'hover:bg-dark-100/80 dark:hover:bg-dark-700/60'
                    )}
                    onClick={() => onSelectChat?.(chat.id)}
                >
                    <div className="relative flex-shrink-0">
                        <Avatar
                            alt={chat.title || chat.members[0]?.displayName || 'Unknown'}
                            src={chat.avatarUrl}
                            size="md"
                            online={chat.members[0]?.onlineStatus === 'online'}
                        />
                        {chat.unreadCount > 0 && (
                            <motion.div
                                className="absolute -top-1 -right-1 bg-gradient-to-br from-rose-500 via-rose-550 to-rose-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg shadow-rose-500/40 ring-2 ring-white dark:ring-dark-800"
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: 'spring', stiffness: 120, damping: 12 }}
                            >
                                {Math.min(chat.unreadCount, 9)}+
                            </motion.div>
                        )}
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-2 mb-0.5">
                            <h3 className="font-semibold text-sm text-dark-900 dark:text-dark-50 truncate">
                                {chat.title || chat.members[0]?.displayName || 'Unknown'}
                            </h3>
                            {chat.lastMessageTime && (
                                <span className="text-xs text-dark-500 dark:text-dark-400 flex-shrink-0 whitespace-nowrap">
                                    {formatTime(chat.lastMessageTime)}
                                </span>
                            )}
                        </div>
                        {chat.lastMessage && (
                            <p
                                className={cn(
                                    'text-xs truncate',
                                    chat.unreadCount > 0
                                        ? 'font-medium text-dark-700 dark:text-dark-200'
                                        : 'text-dark-500 dark:text-dark-400'
                                )}
                            >
                                {truncate(chat.lastMessage.text || '[Media]', 45)}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                        {chat.unreadCount > 0 && (
                            <motion.div
                                className="w-2.5 h-2.5 bg-gradient-to-br from-primary-400 to-primary-500 rounded-full shadow-lg shadow-primary-500/50"
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                            />
                        )}
                        {chat.isMuted && (
                            <VolumeX size={14} className="text-dark-400 dark:text-dark-500" />
                        )}
                    </div>
                </button>

                {isHovered && (
                    <motion.div
                        className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1.5 rounded-lg border border-dark-100 bg-white p-2 shadow-xl dark:border-dark-600 dark:bg-dark-700 dark:shadow-2xl dark:shadow-dark-900/60 backdrop-blur-lg"
                        initial={{ opacity: 0, scale: 0.75, x: 10 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.75, x: 10 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    >
                        <motion.button
                            className="rounded-md p-2 transition-all duration-200 hover:bg-dark-100/80 dark:hover:bg-dark-600/80"
                            onClick={(e) => {
                                e.preventDefault();
                                onTogglePin?.(chat.id);
                            }}
                            title={chat.isPinned ? 'Unpin' : 'Pin'}
                            whileHover={{ scale: 1.15, rotate: chat.isPinned ? 0 : 15 }}
                            whileTap={{ scale: 0.85 }}
                        >
                            <Pin
                                size={16}
                                className={cn(
                                    'transition-all duration-200',
                                    chat.isPinned ? 'text-primary-500' : 'text-dark-400'
                                )}
                            />
                        </motion.button>
                        <motion.button
                            className="rounded-md p-2 transition-all duration-200 hover:bg-dark-100/80 dark:hover:bg-dark-600/80"
                            onClick={(e) => {
                                e.preventDefault();
                                onToggleMute?.(chat.id);
                            }}
                            title={chat.isMuted ? 'Unmute' : 'Mute'}
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.85 }}
                        >
                            {chat.isMuted ? (
                                <Volume2 size={16} className="text-dark-400" />
                            ) : (
                                <VolumeX size={16} className="text-dark-400" />
                            )}
                        </motion.button>
                        <motion.button
                            className="rounded-md p-2 transition-all duration-200 hover:bg-rose-100/80 dark:hover:bg-rose-900/40"
                            onClick={(e) => {
                                e.preventDefault();
                                onDeleteChat?.(chat.id);
                            }}
                            title="Delete"
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.85 }}
                        >
                            <Trash2 size={16} className="text-rose-500" />
                        </motion.button>
                    </motion.div>
                )}
            </motion.div>
        );
    };

    return (
        <div
            data-test="chat-list"
            className="h-full flex flex-col bg-white dark:bg-dark-800 border-r border-dark-200 dark:border-dark-700 w-80 min-w-[320px]"
        >
            <div className="p-4 border-b border-dark-200 dark:border-dark-700">
                <h2 className="text-xl font-bold text-dark-900 dark:text-dark-50 mb-3">Messages</h2>
                <Input
                    placeholder="Search chats..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="text-sm"
                />
            </div>

            <motion.div
                className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-dark-300 dark:scrollbar-thumb-dark-600 space-y-1"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {pinnedChats.length > 0 && (
                    <div className="py-3">
                        <div className="px-4 py-1.5">
                            <h3 className="text-xs font-semibold text-dark-600 dark:text-dark-400 uppercase tracking-wide">
                                ?? Pinned
                            </h3>
                        </div>
                        <div className="space-y-1">{pinnedChats.map(renderChatItem)}</div>
                        <div className="h-px bg-gradient-to-r from-transparent via-dark-200 to-transparent dark:via-dark-700 my-3" />
                    </div>
                )}

                {otherChats.length > 0 ? (
                    <div className="py-3">
                        {otherChats.length > 0 && !pinnedChats.length && (
                            <div className="px-4 py-1.5">
                                <h3 className="text-xs font-semibold text-dark-600 dark:text-dark-400 uppercase tracking-wide">
                                    All Messages
                                </h3>
                            </div>
                        )}
                        <div className="space-y-1">{otherChats.map(renderChatItem)}</div>
                    </div>
                ) : (
                    <motion.div className="flex flex-col items-center justify-center h-40 text-dark-400 px-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div className="text-center">
                            <p className="text-sm font-medium mb-1">No chats found</p>
                            <p className="text-xs text-dark-500">Start a new conversation</p>
                        </div>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

export { ChatList };
