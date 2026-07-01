'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Send,
    Paperclip,
    Smile,
    Mic,
    Plus,
    MoreVertical,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
    id: string;
    sender: string;
    senderAvatar: string;
    content: string;
    timestamp: string;
    isOwn: boolean;
    reactions: { emoji: string; count: number }[];
}

interface ChatAreaProps {
    chatId?: string | null;
    onSendMessage?: (message: string) => void;
}

const MOCK_MESSAGES: Message[] = [
    {
        id: '1',
        sender: 'Jane Smith',
        senderAvatar: 'JS',
        content: "Hey! How's your day going?",
        timestamp: '10:30',
        isOwn: false,
        reactions: [],
    },
    {
        id: '2',
        sender: 'You',
        senderAvatar: 'A',
        content: "Pretty good! Just finished the project.",
        timestamp: '10:31',
        isOwn: true,
        reactions: [{ emoji: '😊', count: 1 }],
    },
    {
        id: '3',
        sender: 'Jane Smith',
        senderAvatar: 'JS',
        content: 'That sounds amazing! Let\' grab coffee later to celebrate!',
        timestamp: '10:32',
        isOwn: false,
        reactions: [],
    },
    {
        id: '4',
        sender: 'You',
        senderAvatar: 'A',
        content: "Love it! I'm free at 3pm.",
        timestamp: '10:33',
        isOwn: true,
        reactions: [{ emoji: '👍', count: 2 }],
    },
];

export const ChatArea: React.FC<ChatAreaProps> = ({ chatId, onSendMessage }) => {
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const handleSendMessage = () => {
        if (message.trim()) {
            const newMessage: Message = {
                id: String(messages.length + 1),
                sender: 'You',
                senderAvatar: 'A',
                content: message,
                timestamp: new Date().toLocaleTimeString('fr-FR', {
                    hour: '2-digit',
                    minute: '2-digit',
                }),
                isOwn: true,
                reactions: [],
            };
            setMessages([...messages, newMessage]);
            onSendMessage?.(message);
            setMessage('');
        }
    };

    if (!chatId) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center h-full"
            >
                <div className="text-center">
                    <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-4"
                    >
                        <span className="text-2xl">💬</span>
                    </motion.div>
                    <h2 className="text-2xl font-bold text-white mb-2">Sélectionnez une conversation</h2>
                    <p className="text-white/60">Choisissez une conversation dans la liste pour commencer</p>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                    'flex items-center justify-between',
                    'px-8 py-6 border-b border-white/10',
                    'bg-white/5'
                )}
            >
                <div>
                    <h2 className="text-lg font-semibold text-white">Jane Smith</h2>
                    <p className="text-xs text-green-400 mt-1">Actif maintenant</p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 hover:bg-white/10 rounded-lg transition-all"
                >
                    <MoreVertical className="w-5 h-5 text-white/70" />
                </motion.button>
            </motion.div>

            {/* Messages Container */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="flex-1 overflow-y-auto px-8 py-8"
            >
                <div className="max-w-3xl mx-auto space-y-4">
                    <AnimatePresence mode="popLayout">
                        {messages.map((msg, idx) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ delay: idx * 0.05 }}
                                className={cn(
                                    'flex gap-3',
                                    msg.isOwn ? 'justify-end' : 'justify-start'
                                )}
                            >
                                {/* Avatar - Left side for others */}
                                {!msg.isOwn && (
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                                        {msg.senderAvatar}
                                    </div>
                                )}

                                {/* Message */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    className={cn(
                                        'max-w-xs lg:max-w-md px-4 py-3 rounded-2xl',
                                        'backdrop-blur-xl transition-all duration-200',
                                        msg.isOwn
                                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-br-none'
                                            : 'bg-white/10 border border-white/20 text-white/90 rounded-bl-none'
                                    )}
                                >
                                    <p className="text-sm leading-relaxed">{msg.content}</p>
                                    <p className={cn(
                                        'text-xs mt-2',
                                        msg.isOwn ? 'text-white/70' : 'text-white/50'
                                    )}>
                                        {msg.timestamp}
                                    </p>
                                </motion.div>

                                {/* Avatar - Right side for own */}
                                {msg.isOwn && (
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center text-xs font-bold text-white">
                                        {msg.senderAvatar}
                                    </div>
                                )}

                                {/* Reactions */}
                                {msg.reactions.length > 0 && (
                                    <div className="flex gap-1">
                                        {msg.reactions.map((reaction, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/5 border border-white/10"
                                            >
                                                <span className="text-sm">{reaction.emoji}</span>
                                                <span className="text-xs text-white/60">{reaction.count}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Typing Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="px-8 py-2 text-xs text-white/50"
            >
                {/* Jane is typing... placeholder */}
            </motion.div>

            {/* Input Area */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                    'flex items-end gap-3',
                    'px-8 py-6 border-t border-white/10',
                    'bg-white/5'
                )}
            >
                {/* Attachments Button */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 hover:bg-white/10 rounded-lg transition-all flex-shrink-0"
                >
                    <Paperclip className="w-5 h-5 text-white/70" />
                </motion.button>

                {/* Message Input */}
                <div className="flex-1 relative">
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSendMessage();
                            }
                        }}
                        placeholder="Écrivez votre message... (Maj+Entrée pour une nouvelle ligne)"
                        rows={3}
                        className={cn(
                            'w-full bg-white/5 border border-white/10 rounded-2xl',
                            'px-4 py-3 text-sm text-white resize-none',
                            'placeholder:text-white/40',
                            'focus:outline-none focus:bg-white/10 focus:border-white/20',
                            'transition-all duration-200',
                            'max-h-32'
                        )}
                    />
                </div>

                {/* Emoji Button */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-all flex-shrink-0"
                >
                    <Smile className="w-5 h-5 text-white/70" />
                </motion.button>

                {/* Voice Button */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 hover:bg-white/10 rounded-lg transition-all flex-shrink-0"
                >
                    <Mic className="w-5 h-5 text-white/70" />
                </motion.button>

                {/* Send Button */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSendMessage}
                    disabled={!message.trim()}
                    className={cn(
                        'p-2 rounded-lg transition-all flex-shrink-0',
                        message.trim()
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700'
                            : 'bg-white/5 opacity-50 cursor-not-allowed'
                    )}
                >
                    <Send className="w-5 h-5 text-white" />
                </motion.button>
            </motion.div>
        </div>
    );
};
