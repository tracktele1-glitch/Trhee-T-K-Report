'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MoreVertical, Reply, Copy, Eye } from 'lucide-react';
import { formatTime, cn } from '@/lib/utils';
import { Avatar } from '@/components/ui';
import type { Message, User } from '@/types';

interface MessageBubbleProps {
    message: Message;
    sender: User;
    isOwn: boolean;
    showAvatar?: boolean;
    isGrouped?: boolean;
    onReply?: (message: Message) => void;
    onDelete?: (messageId: string) => void;
}

const MessageBubble = ({
    message,
    sender,
    isOwn,
    showAvatar = true,
    isGrouped = false,
    onReply,
    onDelete,
}: MessageBubbleProps) => {
    const [showActions, setShowActions] = useState(false);

    const bubbleVariants = {
        initial: { opacity: 0, y: 20, scale: 0.9, x: isOwn ? 10 : -10 },
        animate: {
            opacity: 1,
            y: 0,
            scale: 1,
            x: 0,
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 15,
                duration: 0.3
            }
        },
        exit: { opacity: 0, y: -20, scale: 0.9 },
    };

    const handleCopy = () => {
        if (message.text) {
            navigator.clipboard.writeText(message.text);
        }
    };

    return (
        <motion.div
            className={cn('flex gap-2 w-full', isOwn && 'flex-row-reverse')}
            variants={bubbleVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            {/* Avatar - Only show if showAvatar is true */}
            <div className={cn('flex-shrink-0', showAvatar ? 'w-8 h-8' : 'w-8')}>
                {showAvatar && (
                    <Avatar
                        alt={sender.displayName || sender.username}
                        src={sender.avatarUrl}
                        size="sm"
                    />
                )}
            </div>

            {/* Message Content */}
            <div className={cn('flex flex-col gap-1 max-w-sm lg:max-w-md', isOwn && 'items-end')}>
                {/* Sender Name - Only show if showAvatar is true */}
                {showAvatar && !isOwn && (
                    <span className="text-xs font-semibold text-dark-700 dark:text-dark-300 px-1">
                        {sender.displayName || sender.username}
                    </span>
                )}

                {/* Message Bubble */}
                <motion.div
                    className={cn(
                        'group relative px-4 py-2.5 rounded-2xl backdrop-blur-sm transition-all duration-200',
                        isOwn
                            ? 'bg-gradient-to-br from-primary-500 via-primary-550 to-primary-600 text-white rounded-br-lg shadow-lg hover:shadow-xl hover:shadow-primary-500/20'
                            : 'bg-white dark:bg-dark-600 text-dark-900 dark:text-dark-50 rounded-bl-lg shadow-sm dark:shadow-lg dark:hover:shadow-dark-900/40'
                    )}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onMouseEnter={() => setShowActions(true)}
                    onMouseLeave={() => setShowActions(false)}
                >
                    {/* Reply To */}
                    {message.replyTo && (
                        <div
                            className={cn(
                                'text-xs mb-2 pb-2 border-l-2 pl-2 rounded',
                                isOwn
                                    ? 'border-white/40 bg-white/10 text-white/80'
                                    : 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                            )}
                        >
                            <div className="font-semibold line-clamp-1">
                                {message.replyTo.sender.displayName || message.replyTo.sender.username}
                            </div>
                            <div className="line-clamp-1">{message.replyTo.text}</div>
                        </div>
                    )}

                    {/* Message Text */}
                    <p className="text-sm break-words leading-relaxed">{message.text}</p>

                    {/* Status - Only for own messages */}
                    {isOwn && (
                        <div className="flex items-center gap-1 mt-1 justify-end">
                            <span className="text-xs opacity-70">{formatTime(message.createdAt)}</span>
                            {message.status === 'read' && <Eye size={12} />}
                        </div>
                    )}
                </motion.div>

                {/* Actions */}
                <motion.div
                    className={cn(
                        'flex gap-1 px-1',
                        !showActions && 'opacity-0 group-hover:opacity-100'
                    )}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={showActions ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15, type: 'spring', stiffness: 200 }}
                >
                    <motion.button
                        className="p-1.5 hover:bg-dark-200 dark:hover:bg-dark-500 rounded-lg transition-all duration-200"
                        onClick={() => onReply?.(message)}
                        title="Reply"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <Reply size={14} className="text-dark-600 dark:text-dark-300" />
                    </motion.button>
                    <motion.button
                        className="p-1.5 hover:bg-dark-200 dark:hover:bg-dark-500 rounded-lg transition-all duration-200"
                        onClick={handleCopy}
                        title="Copy"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <Copy size={14} className="text-dark-600 dark:text-dark-300" />
                    </motion.button>
                    {isOwn && (
                        <motion.button
                            className="p-1.5 hover:bg-rose-100 dark:hover:bg-rose-900/30 rounded-lg transition-all duration-200"
                            onClick={() => onDelete?.(message.id)}
                            title="Delete"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <MoreVertical size={14} className="text-dark-600 dark:text-dark-300" />
                        </motion.button>
                    )}
                </motion.div>

                {/* Timestamp - Only for incoming messages and non-grouped */}
                {!isOwn && showAvatar && (
                    <span className="text-xs text-dark-500 dark:text-dark-400 px-1 mt-0.5">
                        {formatTime(message.createdAt)}
                    </span>
                )}
            </div>
        </motion.div>
    );
};

export { MessageBubble };
