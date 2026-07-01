'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Paperclip, Smile } from 'lucide-react';
import { Button } from '@/components/ui';

interface MessageInputProps {
    onSendMessage: (message: string) => void;
    onAttachFile?: () => void;
    onEmojiClick?: () => void;
    isLoading?: boolean;
}

const MessageInput = ({
    onSendMessage,
    onAttachFile,
    onEmojiClick,
    isLoading = false,
}: MessageInputProps) => {
    const [message, setMessage] = useState('');
    const [isComposing, setIsComposing] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleSend = () => {
        if (message.trim() && !isLoading) {
            onSendMessage(message.trim());
            setMessage('');
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey && !isComposing) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setMessage(e.target.value);
        // Auto-resize textarea
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            const newHeight = Math.min(textareaRef.current.scrollHeight, 120);
            textareaRef.current.style.height = `${newHeight}px`;
        }
    };

    return (
        <motion.div
            className="p-4 bg-white dark:bg-dark-800 border-t border-dark-200 dark:border-dark-700"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="flex items-end gap-3">
                {/* Action Buttons */}
                <motion.button
                    className="p-2 hover:bg-dark-100 dark:hover:bg-dark-700 rounded-lg transition-colors text-dark-600 dark:text-dark-400"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onAttachFile}
                >
                    <Paperclip size={20} />
                </motion.button>

                {/* Input Area */}
                <div className="flex-1 relative">
                    <textarea
                        ref={textareaRef}
                        value={message}
                        onChange={handleInput}
                        onKeyDown={handleKeyDown}
                        onCompositionStart={() => setIsComposing(true)}
                        onCompositionEnd={() => setIsComposing(false)}
                        placeholder="Type a message... (Shift+Enter for new line)"
                        className="input-base resize-none max-h-32 py-2"
                        rows={1}
                    />
                </div>

                {/* Emoji and Send */}
                <div className="flex gap-2">
                    <motion.button
                        className="p-2 hover:bg-dark-100 dark:hover:bg-dark-700 rounded-lg transition-colors text-dark-600 dark:text-dark-400"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onEmojiClick}
                    >
                        <Smile size={20} />
                    </motion.button>

                    <Button
                        variant="primary"
                        size="md"
                        onClick={handleSend}
                        disabled={!message.trim() || isLoading}
                        isLoading={isLoading}
                        icon={<Send size={18} />}
                        className="!px-3 !py-2"
                    />
                </div>
            </div>

            {/* Character Count */}
            {message.length > 0 && (
                <motion.div
                    className="text-xs text-dark-400 dark:text-dark-500 mt-2 text-right"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    {message.length} characters
                </motion.div>
            )}
        </motion.div>
    );
};

export { MessageInput };
