export type Theme = 'light' | 'dark' | 'auto';
export type MessageType = 'text' | 'image' | 'video' | 'audio' | 'file' | 'voice';
export type ChatType = 'private' | 'group' | 'channel';
export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';
export type OnlineStatus = 'online' | 'offline' | 'away' | 'do_not_disturb';

export interface User {
    id: string;
    username: string;
    displayName?: string;
    email: string;
    avatarUrl?: string;
    bannerUrl?: string;
    bio?: string;
    onlineStatus: OnlineStatus;
    lastSeen?: Date;
}

export interface Chat {
    id: string;
    type: ChatType;
    title?: string;
    description?: string;
    avatarUrl?: string;
    members: User[];
    lastMessage?: Message;
    lastMessageTime?: Date;
    unreadCount: number;
    isPinned: boolean;
    isMuted: boolean;
    createdAt: Date;
}

export interface Message {
    id: string;
    chatId: string;
    sender: User;
    text?: string;
    type: MessageType;
    mediaUrl?: string;
    status: MessageStatus;
    reactions?: Reaction[];
    replyTo?: Message;
    createdAt: Date;
    editedAt?: Date;
}

export interface Reaction {
    emoji: string;
    users: User[];
}

export interface Notification {
    id: string;
    type: 'mention' | 'reply' | 'call' | 'friend_request' | 'group_invite';
    title: string;
    message: string;
    sender?: User;
    data?: Record<string, any>;
    read: boolean;
    createdAt: Date;
}

export interface Group {
    id: string;
    name: string;
    description?: string;
    avatarUrl?: string;
    members: User[];
    owner: User;
    admins: User[];
    createdAt: Date;
}

export interface Channel {
    id: string;
    name: string;
    description?: string;
    coverUrl?: string;
    subscribers: number;
    messages: Message[];
    createdAt: Date;
}
