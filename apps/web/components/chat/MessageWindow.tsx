'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Video, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, Button, Divider } from '@/components/ui';
import { MessageBubble } from './MessageBubble';
import { MessageInput } from './MessageInput';
import type { Chat, Message } from '@/types';

interface MessageWindowProps {
    chat: Chat | null;
    messages: Message[];
    currentUserId: string;
    onSendMessage: (text: string) => void;
    onReply?: (message: Message) => void;
    onDelete?: (messageId: string) => void;
    isLoadingMessages?: boolean;
    isLoadingMore?: boolean;
    onLoadMore?: () => void;
}

const MessageWindow = ({
    chat,
    messages,
    currentUserId,
    onSendMessage,
    onReply,
    onDelete,
    isLoadingMessages = false,
    isLoadingMore = false,
    onLoadMore,
}: MessageWindowProps) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const messagesContainerRef = useRef<HTMLDivElement>(null);
    const [replyingTo, setReplyingTo] = useState<Message | null>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = (text: string) => {
        onSendMessage(text);
        setReplyingTo(null);
    };

    const handleReply = (message: Message) => {
        setReplyingTo(message);
        onReply?.(message);
    };

    if (!chat) {
        return (
            <motion.div
                className="flex-1 flex flex-col items-center justify-center bg-dark-50 dark:bg-dark-900"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-dark-900 dark:text-dark-50 mb-2">
                        Select a chat to start messaging
                    </h2>
                    <p className="text-dark-600 dark:text-dark-400">
                        Choose a conversation from the sidebar or start a new one
                    </p>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            data-test="message-window"
            className="flex-1 min-w-0 flex flex-col bg-dark-50 dark:bg-dark-900 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            {/* Chat Header */}
            <div className="px-6 py-4 bg-white dark:bg-dark-800 border-b border-dark-200 dark:border-dark-700 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Avatar
                        alt={chat.title || chat.members[0]?.displayName || 'Unknown'}
                        src={chat.avatarUrl}
                        size="lg"
                        online={chat.members[0]?.onlineStatus === 'online'}
                    />
                    <div>
                        <h2 className="text-lg font-bold text-dark-900 dark:text-dark-50">
                            {chat.title || chat.members[0]?.displayName || 'Unknown Chat'}
                        </h2>
                        <p className="text-sm text-dark-600 dark:text-dark-400">
                            {chat.members.length} {chat.members.length === 1 ? 'member' : 'members'}
                        </p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                    <motion.button
                        className="p-2 hover:bg-dark-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Phone size={20} className="text-dark-600 dark:text-dark-400" />
                    </motion.button>
                    <motion.button
                        className="p-2 hover:bg-dark-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Video size={20} className="text-dark-600 dark:text-dark-400" />
                    </motion.button>
                    <motion.button
                        className="p-2 hover:bg-dark-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Info size={20} className="text-dark-600 dark:text-dark-400" />
                    </motion.button>
                </div>
            </div>

            {/* Messages Area */}
            <div
                ref={messagesContainerRef}
                className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 flex flex-col space-y-4 scrollbar-thin scrollbar-thumb-dark-300 dark:scrollbar-thumb-dark-600 scroll-smooth"
            >
                {/* Load More Button */}
                {onLoadMore && (
                    <motion.button
                        className="mx-auto mb-4 text-sm text-primary-500 hover:text-primary-600 font-medium"
                        onClick={onLoadMore}
                        disabled={isLoadingMore}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {isLoadingMore ? 'Loading...' : 'Load earlier messages'}
                    </motion.button>
                )}

                {/* Messages */}
                {messages.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center text-dark-400">
                        <motion.div
                            className="text-center"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <p className="text-lg font-medium mb-1">No messages yet</p>
                            <p className="text-sm">
                                Start the conversation by sending a message!
                            </p>
                        </motion.div>
                    </div>
                ) : (
                    <motion.div
                        className="flex flex-col space-y-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                            staggerChildren: 0.08,
                            delayChildren: 0.15,
                            type: 'spring',
                            stiffness: 60
                        }}
                    >
                        {messages.map((message, index) => {
                            const isOwn = message.sender.id === currentUserId;
                            const sender = message.sender;
                            const prevMessage = messages[index - 1];
                            const nextMessage = messages[index + 1];

                            const isSameSenderAsPrev =
                                prevMessage && prevMessage.sender.id === sender.id;
                            const isSameSenderAsNext =
                                nextMessage && nextMessage.sender.id === sender.id;
                            const timeSincePrev = prevMessage
                                ? message.createdAt.getTime() - prevMessage.createdAt.getTime()
                                : 0;
                            const timeToNext = nextMessage
                                ? nextMessage.createdAt.getTime() - message.createdAt.getTime()
                                : 0;

                            const showAvatar =
                                !isSameSenderAsPrev || timeSincePrev > 180000; // 3 min gap
                            const isGrouped =
                                isSameSenderAsNext &&
                                timeToNext < 180000 &&
                                timeToNext > 0;

                            // Show date separator
                            const showDateSeparator =
                                !prevMessage ||
                                prevMessage.createdAt.toDateString() !== message.createdAt.toDateString();

                            return (
                                <motion.div
                                    key={message.id}
                                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{
                                        type: 'spring',
                                        stiffness: 120,
                                        damping: 18,
                                        duration: 0.3
                                    }}
                                >
                                    {/* Date Separator */}
                                    {showDateSeparator && (
                                        <motion.div
                                            className="flex items-center gap-3 my-6 first:mt-0"
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <div className="flex-1 h-px bg-gradient-to-r from-dark-200 via-dark-300 to-transparent dark:from-dark-700 dark:via-dark-600 dark:to-transparent" />
                                            <span className="text-xs font-semibold text-dark-600 dark:text-dark-400 whitespace-nowrap px-3 py-1 bg-dark-50 dark:bg-dark-800 rounded-full">
                                                {message.createdAt.toLocaleDateString('en-US', {
                                                    weekday: 'short',
                                                    month: 'short',
                                                    day: 'numeric',
                                                })}
                                            </span>
                                            <div className="flex-1 h-px bg-gradient-to-l from-dark-200 via-dark-300 to-transparent dark:from-dark-700 dark:via-dark-600 dark:to-transparent" />
                                        </motion.div>
                                    )}

                                    {/* Message Group */}
                                    <div className={cn(
                                        'flex transition-all',
                                        isOwn ? 'justify-end' : 'justify-start',
                                        !showAvatar && 'ml-14' // Indent grouped messages
                                    )}>
                                        <MessageBubble
                                            message={message}
                                            sender={sender}
                                            isOwn={isOwn}
                                            showAvatar={showAvatar}
                                            isGrouped={isGrouped}
                                            onReply={handleReply}
                                            onDelete={onDelete}
                                        />
                                    </div>
                                </motion.div>
                            );
                        })}
                        <div ref={messagesEndRef} className="pt-4" />
                    </motion.div>
                )}
            </div>

            {/* Reply Preview */}
            {replyingTo && (
                <motion.div
                    className="px-6 py-3 bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/30 dark:to-primary-800/20 border-l-4 border-primary-500 flex items-center justify-between backdrop-blur-sm"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                >
                    <div>
                        <p className="text-sm font-semibold text-dark-900 dark:text-dark-50 mb-0.5">
                            Replying to {replyingTo.sender.displayName || replyingTo.sender.username}
                        </p>
                        <p className="text-sm text-dark-600 dark:text-dark-300 truncate">
                            {replyingTo.text}
                        </p>
                    </div>
                    <motion.button
                        onClick={() => setReplyingTo(null)}
                        className="text-dark-400 hover:text-dark-600 dark:hover:text-dark-200 ml-4 flex-shrink-0"
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        ✕
                    </motion.button>
                </motion.div>
            )}

            {/* Message Input */}
            <MessageInput onSendMessage={handleSendMessage} />
        </motion.div>
    );
};

export { MessageWindow };
