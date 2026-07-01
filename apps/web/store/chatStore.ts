import { create } from 'zustand';
import type { Chat, Message, User } from '@/types';

interface ChatStore {
    chats: Chat[];
    selectedChatId: string | null;
    currentUser: User | null;
    messages: Record<string, Message[]>;

    // Actions
    setChats: (chats: Chat[]) => void;
    selectChat: (chatId: string) => void;
    setCurrentUser: (user: User) => void;
    addMessage: (chatId: string, message: Message) => void;
    setMessages: (chatId: string, messages: Message[]) => void;
    deleteMessage: (chatId: string, messageId: string) => void;
    toggleChatPin: (chatId: string) => void;
    toggleChatMute: (chatId: string) => void;
    deleteChat: (chatId: string) => void;
}

export const useChatStore = create<ChatStore>((set) => ({
    chats: [],
    selectedChatId: null,
    currentUser: null,
    messages: {},

    setChats: (chats) => set({ chats }),

    selectChat: (chatId) => set({ selectedChatId: chatId }),

    setCurrentUser: (user) => set({ currentUser: user }),

    addMessage: (chatId, message) =>
        set((state) => ({
            messages: {
                ...state.messages,
                [chatId]: [...(state.messages[chatId] || []), message],
            },
        })),

    setMessages: (chatId, messages) =>
        set((state) => ({
            messages: {
                ...state.messages,
                [chatId]: messages,
            },
        })),

    deleteMessage: (chatId, messageId) =>
        set((state) => ({
            messages: {
                ...state.messages,
                [chatId]: state.messages[chatId]?.filter((m) => m.id !== messageId) || [],
            },
        })),

    toggleChatPin: (chatId) =>
        set((state) => ({
            chats: state.chats.map((chat) =>
                chat.id === chatId ? { ...chat, isPinned: !chat.isPinned } : chat
            ),
        })),

    toggleChatMute: (chatId) =>
        set((state) => ({
            chats: state.chats.map((chat) =>
                chat.id === chatId ? { ...chat, isMuted: !chat.isMuted } : chat
            ),
        })),

    deleteChat: (chatId) =>
        set((state) => ({
            chats: state.chats.filter((chat) => chat.id !== chatId),
            selectedChatId: state.selectedChatId === chatId ? null : state.selectedChatId,
        })),
}));
