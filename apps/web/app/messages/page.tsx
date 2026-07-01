'use client';

import React, { useState } from 'react';
import { PremiumLayout } from '@/components/layout/PremiumLayout';
import { ChatArea } from '@/components/layout/ChatArea';

export default function MessagesPage() {
    const [selectedChat, setSelectedChat] = useState<string | null>(null);

    const handleSendMessage = (message: string) => {
        console.log('Message sent:', message);
    };

    return (
        <PremiumLayout selectedChat={selectedChat} onSelectChat={setSelectedChat}>
            <ChatArea chatId={selectedChat} onSendMessage={handleSendMessage} />
        </PremiumLayout>
    );
}
