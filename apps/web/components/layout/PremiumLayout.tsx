'use client';

import React, { ReactNode, useState } from 'react';
import { motion } from 'framer-motion';
import { Topbar } from './Topbar';
import { Dock } from './DockNav';
import { ChatListPanel } from './ChatListPanel';
import { RightPanel } from './RightPanel';
import { StatusBar } from './StatusBar';

interface PremiumLayoutProps {
    children: ReactNode;
    selectedChat?: string | null;
    onSelectChat?: (chatId: string) => void;
}

export const PremiumLayout: React.FC<PremiumLayoutProps> = ({
    children,
    selectedChat: externalSelectedChat = null,
    onSelectChat: externalOnSelectChat
}) => {
    const [isRightPanelOpen, setIsRightPanelOpen] = useState(true);
    const [internalSelectedChat, setInternalSelectedChat] = useState<string | null>(null);

    const selectedChat = externalSelectedChat !== null ? externalSelectedChat : internalSelectedChat;
    const setSelectedChat = externalOnSelectChat || setInternalSelectedChat;

    return (
        <div className="h-screen w-full flex flex-col bg-gradient-to-br from-[#070B14] via-[#0d1424] to-[#0a0f1f] overflow-hidden">
            {/* Topbar */}
            <Topbar onAIToggle={() => setIsRightPanelOpen(!isRightPanelOpen)} />

            {/* Main Grid Layout */}
            <div
                className="flex-1 grid"
                style={{
                    gridTemplateColumns: '90px 360px 1fr 340px',
                    gridTemplateRows: '1fr auto',
                    gap: '0',
                }}
            >
                {/* Left Dock */}
                <Dock selectedChat={selectedChat} onSelectChat={setSelectedChat} />

                {/* Chat List Panel */}
                <ChatListPanel
                    selectedChat={selectedChat}
                    onSelectChat={setSelectedChat}
                />

                {/* Main Content Area */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col overflow-hidden"
                    style={{ gridColumn: '3 / 4', gridRow: '1 / 3' }}
                >
                    {children}
                </motion.div>

                {/* Right Panel */}
                {isRightPanelOpen && (
                    <RightPanel onClose={() => setIsRightPanelOpen(false)} />
                )}

                {/* Status Bar - spans all columns */}
                <div style={{ gridColumn: '1 / -1', gridRow: 'auto' }}>
                    <StatusBar />
                </div>
            </div>
        </div>
    );
};
