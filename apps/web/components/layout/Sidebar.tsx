'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    MessageCircle,
    Users,
    Megaphone,
    Zap,
    Settings,
    HelpCircle,
    Bookmark,
    Archive,
    Menu,
    X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar } from '@/components/ui';

const navItems = [
    { icon: MessageCircle, label: 'Messages', href: '/messages' },
    { icon: Users, label: 'Contacts', href: '/contacts' },
    { icon: Megaphone, label: 'Channels', href: '/channels' },
    { icon: Zap, label: 'Stories', href: '/stories' },
    { icon: Bookmark, label: 'Saved', href: '/saved' },
    { icon: Archive, label: 'Archive', href: '/archive' },
];

const bottomItems = [
    { icon: Settings, label: 'Settings', href: '/settings' },
    { icon: HelpCircle, label: 'Help', href: '/help' },
];

interface SidebarProps {
    user?: { displayName: string; avatarUrl?: string };
}

const Sidebar = ({ user }: SidebarProps) => {
    const pathname = usePathname();
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const renderNav = () => (
        <>
            <nav className="flex-1 py-4">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link key={item.href} href={item.href}>
                            <motion.div
                                className={cn(
                                    'flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-all',
                                    isActive
                                        ? 'bg-primary-500 text-white'
                                        : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-700'
                                )}
                                whileHover={{ x: 4 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Icon size={20} />
                                <span className="font-medium text-sm">{item.label}</span>
                            </motion.div>
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t border-dark-200 dark:border-dark-700 py-4 space-y-2">
                {bottomItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link key={item.href} href={item.href}>
                            <motion.div
                                className={cn(
                                    'flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-all',
                                    isActive
                                        ? 'bg-primary-500 text-white'
                                        : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-700'
                                )}
                                whileHover={{ x: 4 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Icon size={20} />
                                <span className="font-medium text-sm">{item.label}</span>
                            </motion.div>
                        </Link>
                    );
                })}
            </div>

            {user && (
                <div className="border-t border-dark-200 dark:border-dark-700 pt-4">
                    <Link href="/profile">
                        <motion.div
                            className="flex items-center gap-3 px-4 py-3 mx-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-700 transition-all"
                            whileHover={{ x: 4 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Avatar
                                alt={user.displayName}
                                src={user.avatarUrl}
                                size="sm"
                            />
                            <span className="font-medium text-sm text-dark-900 dark:text-dark-50 truncate">
                                {user.displayName}
                            </span>
                        </motion.div>
                    </Link>
                </div>
            )}
        </>
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex md:w-64 md:flex-col bg-white dark:bg-dark-800 border-r border-dark-200 dark:border-dark-700">
                <div className="p-4">
                    <h1 className="text-2xl font-bold text-primary-500">TchatEngine</h1>
                </div>
                {renderNav()}
            </aside>

            {/* Mobile Header */}
            <div className="md:hidden flex items-center justify-between p-4 bg-white dark:bg-dark-800 border-b border-dark-200 dark:border-dark-700">
                <h1 className="text-2xl font-bold text-primary-500">TchatEngine</h1>
                <button
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                    className="p-2 hover:bg-dark-100 dark:hover:bg-dark-700 rounded-lg"
                >
                    {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Sidebar */}
            {isMobileOpen && (
                <motion.aside
                    className="md:hidden absolute top-16 left-0 right-0 bottom-0 bg-white dark:bg-dark-800 border-r border-dark-200 dark:border-dark-700 z-40 flex flex-col"
                    initial={{ x: '-100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '-100%' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                >
                    {renderNav()}
                </motion.aside>
            )}
        </>
    );
};

export { Sidebar };
